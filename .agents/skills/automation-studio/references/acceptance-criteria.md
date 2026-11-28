# Acceptance criteria as seam cases

Use while writing a spec (`/to-spec`) or slicing tickets (`/to-tickets`) for PLC behavior. Each
criterion becomes rows that the seam check runs unchanged.

## Pick the seams

- A seam is a task interface variable (`Task:var`) or a global the spec names. Choose what an
  operator, the HMI, or a neighbouring task would see: commands in, states and outputs out.
- Write task-local seams with the PVI task name, which `as plc var resolve-task <program>` returns.
  Names are cut to 10 characters: the program `GlobalProbe` runs as `GlobalProb`. Globals use the
  bare name; structure members use dot notation (`gMachine.cmd.start`).
- For a new feature, the spec names each seam variable with its type. The implementer declares them
  first, so the first run of a case is red, not broken.

## Convert time to ticks

`as sim step` counts system ticks, not task cycles.

- Ticks per task cycle = `Cyclic<N>Duration` ÷ `SystemTick`, both from `as hardware read <cpu>`. The
  task's class is the `<TaskClass Name="Cyclic#N">` that holds it in `Physical/<config>/<cpu>/Cpu.sw`.
- A duration converts with `SystemTick` alone: 2 s at a 1000 µs tick is 2000 ticks.
- A timing criterion gets a case on each side of its limit, at least one task cycle away: "still
  open at 1.9 s" and "closed at 2.1 s". A case on the exact limit depends on cycle phase and flickers.

## Write the rows

In the spec, one table per scenario, with the columns of the cases file. Example for a `Filler` task
in a 10 ms class with a 1000 µs system tick (10 ticks per cycle):

| Case | Given | Ticks | Expect |
| --- | --- | --- | --- |
| fill command opens the valve within one cycle | `Filler:cmdFill` TRUE, `Filler:fillCount` 0 | 10 | `Filler:valveOpen` TRUE |
| valve still open at 1.9 s | | 1890 | `Filler:valveOpen` TRUE, `Filler:fillCount` 0 |
| valve closed and one fill counted at 2.1 s | | 200 | `Filler:valveOpen` FALSE, `Filler:fillCount` 1 |

The matching `tests/arsim/filler-timed-fill.json`:

```json
{
  "slice": "filler-timed-fill",
  "cases": [
    {
      "name": "fill command opens the valve within one cycle",
      "given": { "Filler:cmdFill": true, "Filler:fillCount": 0 },
      "ticks": 10,
      "expect": { "Filler:valveOpen": true }
    },
    {
      "name": "valve still open at 1.9 s",
      "ticks": 1890,
      "expect": { "Filler:valveOpen": true, "Filler:fillCount": 0 }
    },
    {
      "name": "valve closed and one fill counted at 2.1 s",
      "ticks": 200,
      "expect": { "Filler:valveOpen": false, "Filler:fillCount": 1 }
    }
  ]
}
```

Cases in one file run in order on one ARSim session, and each case continues from the state the
previous one left; its ticks count from there. Start every scenario with a case whose `given` sets
each seam the scenario relies on. Each file starts on a freshly started ARSim, after `_INIT` and a
few seconds of free running: put start-up behavior in the first case of its own file.

REAL seams take a `"tolerance"` on the case, the largest difference that still counts as a match.

## Mark what ARSim cannot prove

Tag a criterion `hardware-only` when its result depends on something ARSim does not model: real I/O
timing and wiring, fieldbus behavior, safety functions, drive and motor physics, or operator handling
of the panel. Name where it will be checked instead (commissioning step, FAT item), so the gap stays
visible in the PR.

## Slice into tickets

- One ticket is one vertical slice with one cases file, `tests/arsim/<slice>.json`, named in the
  ticket.
- The ticket lists its criteria and the case names that prove them.
- When a slice reads a seam another slice introduces, record it as a blocker, so `/implement-spec`
  builds the slices in order.
