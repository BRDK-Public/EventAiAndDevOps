<#
.SYNOPSIS
Runs seam cases against ARSim and reports each one as green, red, or broken.

.DESCRIPTION
Targets ARSim on 127.0.0.1 only. Builds the project and starts ARSim with it
(as build sim), and reinstalls ARSim before every further file, so each file starts
from _INIT on the code as it is on disk. Then, for every case in a file:
  1. halts cyclic processing and writes every "given" value,
  2. runs "ticks" system ticks (as sim step) and waits until ARSim halts again,
  3. waits SettleMs, because a read right after a step can return the pre-step value,
  4. reads every "expect" variable in one call and compares it.

BOOL compares TRUE/FALSE/1/0; numbers compare numerically within "tolerance"
(default 0); anything else compares as case-insensitive text. Cases in one file
run in order on one ARSim session; each case continues from the state the previous
case left.

Cases file (JSON):
{
  "slice": "conveyor-start",
  "cases": [
    {
      "name": "start command switches the motor on in one cycle",
      "given": { "Conveyor:cmdStart": true },
      "ticks": 1,
      "expect": { "Conveyor:motorOn": true, "Conveyor:state": 2 },
      "tolerance": 0
    }
  ]
}

Variable names use the `as plc var` form: Task:var for task-local variables,
the bare name for globals, dot notation for structure members.

Exit codes: 0 every case green, 1 at least one red, 2 at least one broken.

.PARAMETER Cases
Cases files: a path, a wildcard (tests/arsim/*.json is the full suite), or a
comma-separated list of either.

.PARAMETER Project
Path to the .apj file. Defaults to the project found from the current directory.

.PARAMETER Reuse
Skip the build and the restarts: run every file on the ARSim that is running now,
which must be in RUN with its service interface. Files then share state and run the
code ARSim already has. Use it to rerun edited cases when the code has not changed
since the last full run.

.PARAMETER SettleMs
Pause between the end of a step and the read. Default 1000.

.PARAMETER TimeoutSec
Limit for ARSim to reach RUN after it is started, and for each step to finish. Default 120.

.EXAMPLE
powershell -NoProfile -ExecutionPolicy Bypass -File tests/arsim/seam-check.ps1 -Cases tests/arsim/conveyor-start.json

.EXAMPLE
powershell -NoProfile -ExecutionPolicy Bypass -File tests/arsim/seam-check.ps1 -Cases tests/arsim/*.json

.EXAMPLE
powershell -NoProfile -ExecutionPolicy Bypass -File tests/arsim/seam-check.ps1 -Cases tests/arsim/conveyor-start.json -Reuse
#>
[CmdletBinding(PositionalBinding = $false)]
param(
    [Parameter(Mandatory = $true, Position = 0)][string[]]$Cases,
    [string]$Project,
    [switch]$Reuse,
    [int]$SettleMs = 1000,
    [int]$TimeoutSec = 120
)

$ErrorActionPreference = 'Stop'
$Target = '127.0.0.1'
$Invariant = [Globalization.CultureInfo]::InvariantCulture

function Invoke-As {
    param([string[]]$AsArgs, [switch]$Text)
    $ErrorActionPreference = 'Continue'
    $all = @()
    if ($Project) { $all += @('--project', $Project) }
    $all += $AsArgs
    if (-not $Text) { $all += @('--format', 'json') }
    $out = (& as @all 2>$null | Out-String)
    $code = $LASTEXITCODE
    $json = $null
    if (-not $Text) { try { $json = $out | ConvertFrom-Json } catch { $json = $null } }
    [pscustomobject]@{ Code = $code; Json = $json; Text = $out.Trim() }
}

function Wait-Run([int]$Seconds) {
    $deadline = (Get-Date).AddSeconds($Seconds)
    do {
        $s = Invoke-As @('sim', 'status')
        if ($s.Json -and "$($s.Json.data.state)" -eq 'RUN') { return $s.Json.data }
        Start-Sleep -Seconds 1
    } while ((Get-Date) -lt $deadline)
    $why = $s.Text
    if ($s.Json -and $s.Json.data.error) { $why = $s.Json.data.error }
    elseif ($s.Json -and $s.Json.data.state) { $why = "state $($s.Json.data.state)" }
    $hint = ''
    if ($Reuse) { $hint = ' Run without -Reuse to build and start it.' }
    throw "ARSim is not in RUN after $Seconds s ($why).$hint"
}

function Invoke-Step([int]$Ticks) {
    if ($Ticks -lt 1) { throw "ticks must be 1 or more (as sim step 0 resumes free running)" }
    $r = Invoke-As @('sim', 'step', "$Ticks")
    if ($r.Code -ne 0) { throw "as sim step $Ticks failed: $($r.Text)" }
    Start-Sleep -Milliseconds 500
    $deadline = (Get-Date).AddSeconds($TimeoutSec)
    do {
        $q = Invoke-As @('sim', 'step', 'query')
        if ($q.Json -and "$($q.Json.data.remainingSteps)" -eq '-1') { return }
        Start-Sleep -Milliseconds 200
    } while ((Get-Date) -lt $deadline)
    throw "ARSim did not halt within $TimeoutSec s after as sim step $Ticks"
}

function Connect-Sim {
    Invoke-As @('plc', 'disconnect') | Out-Null
    $c = Invoke-As @('plc', 'connect', '--ip', $Target)
    if (-not ($c.Json -and $c.Json.data.connected)) {
        Invoke-As @('pvimanager', 'start') | Out-Null
        $c = Invoke-As @('plc', 'connect', '--ip', $Target)
    }
    if (-not ($c.Json -and $c.Json.data.connected)) { throw "as plc connect --ip $Target failed: $($c.Text)" }
    $c.Json.data
}

function Format-Value($Value) {
    if ($Value -is [bool]) { if ($Value) { return 'TRUE' } return 'FALSE' }
    return "$Value"
}

function Write-Seam([string]$Name, $Value) {
    $v = Format-Value $Value
    if ($Assignments) { $w = Invoke-As @('plc', 'var', 'write', "$Name=$v") }
    else { $w = Invoke-As @('plc', 'var', 'write', $Name, '--value', $v) }
    if ($w.Json -and ($w.Json.data.written -or $w.Json.data.operationSuccess)) { return }
    $why = $w.Text
    $item = @($w.Json.data.variables | Where-Object { $_.error }) | Select-Object -First 1
    if ($item) { $why = $item.error }
    elseif ($w.Json.error.message) { $why = $w.Json.error.message }
    throw "write $Name failed: $(($why -split "`r?`n")[0])"
}

function ConvertTo-Number([string]$Value) {
    $n = 0.0
    $style = [Globalization.NumberStyles]::Float
    if ([double]::TryParse($Value, $style, $Invariant, [ref]$n)) { return $n }
    if ([double]::TryParse($Value, $style, [Globalization.CultureInfo]::CurrentCulture, [ref]$n)) { return $n }
    return $null
}

function Test-Value([string]$Actual, [string]$Expected, [string]$TypeName, [double]$Tolerance) {
    if ($TypeName -eq 'BOOL') {
        $bool = @{ 'true' = 'TRUE'; '1' = 'TRUE'; 'false' = 'FALSE'; '0' = 'FALSE' }
        $a = $bool[$Actual.ToLowerInvariant()]
        $e = $bool[$Expected.ToLowerInvariant()]
        return ($null -ne $e) -and ($a -eq $e)
    }
    $a = ConvertTo-Number $Actual
    $e = ConvertTo-Number $Expected
    if ($null -ne $a -and $null -ne $e) { return [math]::Abs($a - $e) -le $Tolerance }
    return $Actual -eq $Expected
}

$files = @()
foreach ($pattern in @($Cases | ForEach-Object { $_ -split ',' } | Where-Object { $_.Trim() })) {
    $pattern = $pattern.Trim()
    $found = @(Get-ChildItem -Path $pattern -File -ErrorAction SilentlyContinue)
    if ($found.Count -eq 0) { Write-Host "BROKEN: no cases file matches '$pattern'"; exit 2 }
    $files += $found
}

$rows = New-Object System.Collections.Generic.List[object]
function Add-Row($File, $Case, $Seam, $Expected, $Actual, $Result) {
    $rows.Add([pscustomobject]@{ File = $File; Case = $Case; Seam = $Seam; Expected = $Expected; Actual = $Actual; Result = $Result })
}

try {
    # as-cli builds differ: newer ones write Name=Value items, 2.1.0 writes <name> --value <v>.
    $Assignments = (Invoke-As @('plc', 'var', 'write', '--help') -Text).Text -match 'Name=Value'
    if (-not $Reuse) {
        Write-Host '> as build sim'
        $b = Invoke-As @('build', 'sim', '--filter', 'errors') -Text
        if ($b.Code -ne 0) { Write-Host $b.Text; throw 'as build sim failed' }
    }
    $index = 0
    foreach ($file in $files) {
        if (-not $Reuse -and $index -gt 0) {
            $b = Invoke-As @('build', 'sim', '--no-build') -Text
            if ($b.Code -ne 0) { throw "as build sim --no-build failed: $($b.Text)" }
        }
        $index++
        $wait = $TimeoutSec
        if ($Reuse) { $wait = 5 }
        $run = Wait-Run $wait
        $plc = Connect-Sim
        Write-Host ("## {0}: ARSim {1}, AR {2}, {3}" -f $file.Name, $run.state, $plc.arVersion, $plc.cpuType)
        $spec = Get-Content -Raw -LiteralPath $file.FullName | ConvertFrom-Json
        Invoke-Step 1
        if (@($spec.cases).Count -eq 0) { Add-Row $file.Name '-' '-' '-' 'file has no cases' 'BROKEN'; continue }
        foreach ($case in @($spec.cases)) {
            try {
                if (-not $case.expect -or @($case.expect.PSObject.Properties).Count -eq 0) { throw 'case has no expect' }
                if ($case.given) {
                    foreach ($p in $case.given.PSObject.Properties) { Write-Seam $p.Name $p.Value }
                }
                $ticks = 1
                if ($null -ne $case.ticks) { $ticks = [int]$case.ticks }
                Invoke-Step $ticks
                Start-Sleep -Milliseconds $SettleMs
                $tolerance = 0.0
                if ($null -ne $case.tolerance) { $tolerance = [double]$case.tolerance }
                $expect = @($case.expect.PSObject.Properties)
                $read = Invoke-As (@('plc', 'var', 'read') + @($expect | ForEach-Object { $_.Name }))
                if (-not $read.Json) { throw "read failed: $($read.Text)" }
                foreach ($p in $expect) {
                    $want = Format-Value $p.Value
                    $v = @($read.Json.data.variables | Where-Object { $_.name -eq $p.Name }) | Select-Object -First 1
                    if (-not $v -or $v.error) {
                        $why = 'not returned'
                        if ($v) { $why = $v.error }
                        Add-Row $file.Name $case.name $p.Name $want $why 'BROKEN'
                        continue
                    }
                    $result = 'RED'
                    if (Test-Value "$($v.value)" $want "$($v.typeName)" $tolerance) { $result = 'GREEN' }
                    Add-Row $file.Name $case.name $p.Name $want "$($v.value)" $result
                }
            }
            catch {
                Add-Row $file.Name $case.name '-' '-' "$($_.Exception.Message)" 'BROKEN'
            }
        }
    }
}
catch {
    Add-Row '-' '-' '-' '-' "$($_.Exception.Message)" 'BROKEN'
}
finally {
    Invoke-As @('sim', 'step', 'resume') | Out-Null
    Invoke-As @('plc', 'disconnect') | Out-Null
}

Write-Host ''
Write-Host '| File | Case | Seam | Expected | Actual | Result |'
Write-Host '| --- | --- | --- | --- | --- | --- |'
foreach ($r in $rows) {
    Write-Host ("| {0} | {1} | ``{2}`` | {3} | {4} | {5} |" -f $r.File, $r.Case, $r.Seam, $r.Expected, $r.Actual, $r.Result)
}
$green = @($rows | Where-Object { $_.Result -eq 'GREEN' }).Count
$red = @($rows | Where-Object { $_.Result -eq 'RED' }).Count
$broken = @($rows | Where-Object { $_.Result -eq 'BROKEN' }).Count
Write-Host ''
if ($broken -gt 0) { Write-Host "RESULT: BROKEN ($broken broken, $red red, $green green)"; exit 2 }
if ($red -gt 0) { Write-Host "RESULT: RED ($red red, $green green)"; exit 1 }
Write-Host "RESULT: GREEN ($green green)"
exit 0
