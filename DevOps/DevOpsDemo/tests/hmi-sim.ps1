<#
.SYNOPSIS
    Starts or stops ARsim with the mapp View HMI so HMI changes can be checked in a browser.

.DESCRIPTION
    start: builds the simulation, starts ARsim, waits until the HMI answers on
           http://127.0.0.1:81 and prints the HMI evidence folder for screenshots.
    stop:  stops ARsim and the project daemon, and reverts the project files that
           'as sim enable' changed, so they are never committed.

.EXAMPLE
    .\tests\hmi-sim.ps1 start
    .\tests\hmi-sim.ps1 stop
#>
param(
    [Parameter(Mandatory = $true)][ValidateSet('start', 'stop')][string]$Action,
    [int]$TimeoutSec = 300
)

$ErrorActionPreference = 'Stop'
# The mappView widget build fails when cmd ignores the current folder (see AGENTS.md).
Remove-Item Env:NoDefaultCurrentDirectoryInExePath -ErrorAction SilentlyContinue

$root = Split-Path $PSScriptRoot -Parent
$exe = Join-Path $root 'as.exe'
$proj = Join-Path $root 'DevOpsDemo.apj'
$hmiUrl = 'http://127.0.0.1:81'
$simEditsFile = Join-Path ([IO.Path]::GetTempPath()) 'devopsdemo-sim-edits.txt'

function Invoke-As([string[]]$CliArgs) {
    & $exe --project $proj @CliArgs 2>&1 | ForEach-Object { Write-Host "  | $_" }
    return $LASTEXITCODE
}

function Stop-Sim {
    Invoke-As @('sim', 'stop') | Out-Null
    Get-Process ar000loader, AR000, arsim -ErrorAction SilentlyContinue |
        Stop-Process -Force -ErrorAction SilentlyContinue
}

Push-Location $root
try {
    if ($Action -eq 'stop') {
        Stop-Sim
        Invoke-As @('daemon', 'stop') | Out-Null
        # 'as sim enable' edits project configuration; keep those edits out of the change.
        if (Test-Path $simEditsFile) {
            $simEdits = @(Get-Content $simEditsFile | Where-Object { $_ })
            if ($simEdits.Count -gt 0) { git checkout -- @simEdits }
            Remove-Item $simEditsFile
        }
        Write-Host 'ARsim stopped.'
        exit 0
    }

    Stop-Sim
    $before = @(git diff --name-only --relative)
    Invoke-As @('sim', 'enable', '--no-clean', '--no-start') | Out-Null
    @(git diff --name-only --relative) | Where-Object { $before -notcontains $_ } | Set-Content $simEditsFile
    if ((Invoke-As @('--timeout', '900000', 'build', 'sim')) -ne 0) { throw 'as build sim failed' }

    $deadline = (Get-Date).AddSeconds($TimeoutSec)
    $ready = $false
    while (-not $ready -and (Get-Date) -lt $deadline) {
        try {
            $ready = (Invoke-WebRequest $hmiUrl -UseBasicParsing -TimeoutSec 10).StatusCode -eq 200
        } catch {
            Start-Sleep -Seconds 5
        }
    }
    if (-not $ready) { throw "HMI did not answer on $hmiUrl within $TimeoutSec s" }

    $branch = (git branch --show-current) -replace '[\\/]', '-'
    $evidence = Join-Path 'C:\factory-evidence' $branch
    New-Item -ItemType Directory -Force $evidence | Out-Null
    Write-Host "HMI is up: $hmiUrl"
    Write-Host "HMI evidence folder: $evidence"
}
finally {
    Pop-Location
}
