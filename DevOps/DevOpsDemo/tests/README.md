# HMI tests

## Python integration tests

These pytest tests run the same ARsim and PLC integration workflow as `run-integration-tests.ps1`.
Run them from this directory:

```powershell
pytest -q -s test_machine_sim.py -rA
```

The `-s` option shows the parsed build, ARsim, PLC, and runtime logbook responses while the tests run.

To run only some steps of `run-integration-tests.ps1`, pass their names (wildcards allowed) to `-Only`
from `DevOps/DevOpsDemo/`. Setup steps (build, ARsim boot, connect) and the runtime logbook guards
always run:

```powershell
.\tests\run-integration-tests.ps1 -Only 'Reset counter*'
```

The software factory's Automated check uses this to run only the Test-Steps a pull request adds.

## HMI check (software factory)

`hmi-sim.ps1` starts ARsim with the HMI on `http://127.0.0.1:81` and stops it again, so the
Implementer task can look at an HMI change with `playwright-cli` (see the Software Factory section
of `AGENTS.md`). From `DevOps/DevOpsDemo/`:

```powershell
.\tests\hmi-sim.ps1 start   # build sim, start ARsim, wait for the HMI, print the evidence folder
.\tests\hmi-sim.ps1 stop    # stop ARsim and revert the project edits 'as sim enable' made
```

## Playwright HMI tests

These Playwright tests check the running DevOpsDemo HMI.

## Get started

From this directory, install the dependencies once:

```powershell
npm install
```

Before running a test:

- Start the HMI at `http://127.0.0.1:81`.
- Make sure PVI Manager and the PLC/ARsim are available.
- Make sure the running Main task contains the `Reboot` BOOL variable.

If the HMI reports that the maximum number of clients has been reached, close other HMI browser sessions and try again.

## Run the tests

For a visible demo, open Chrome and watch the workflow:

```powershell
npm run test:demo
```

For a normal or CI check, run the same workflow headlessly:

```powershell
npm run test:hmi
```

Both commands test the same HMI workflow. The only difference is that `test:demo` shows the browser and presentation feedback, while `test:hmi` runs without a visible browser.