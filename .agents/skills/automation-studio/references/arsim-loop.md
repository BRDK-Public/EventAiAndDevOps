# The ARSim loop

Use while writing or running seam cases (Prove) or chasing a fault in ARSim (Debug). Everything here
was observed on AS 6.7 with ARSim AR 6.7.8 unless it sits under "Not yet verified".

## Start ARSim

- `as build sim` builds, stops any running ARSim, installs the build, and starts ARSim with the
  service interface on `127.0.0.1:4002`. `as build sim --no-build` reinstalls the last build, which
  restarts every task from `_INIT`. RUN follows some seconds after the command returns: poll
  `as sim status` until `state` is `RUN`.
- The first `as` command on a project that has a simulation build starts ARSim from that build
  without the service interface (`ar000loader.exe -s`). `as sim status` and `as sim step` cannot
  reach it, and it runs the last simulation build, not the code on disk. `as build sim` replaces it.
- On the PC configuration used here, `as build sim` worked without `as sim enable`. When
  `as build sim` reports that simulation is not enabled, run `as sim enable`; it also cleans the
  build unless you pass `--no-clean`. Check `git status` afterwards and commit or revert what it
  changed.
- `as plc connect --ip 127.0.0.1` starts PVI when needed and returns `cpuState`, `cpuType`, and
  `arVersion` for the evidence.

## Run the seam check

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File tests/arsim/seam-check.ps1 -Cases tests/arsim/<slice>.json
powershell -NoProfile -ExecutionPolicy Bypass -File tests/arsim/seam-check.ps1 -Cases tests/arsim/*.json
```

- Every run builds the project and starts ARSim with it, then reinstalls ARSim before each further
  file, so each file starts from `_INIT` on the code as it is on disk. On a small project one file
  takes about a minute, most of it the build.
- `-Reuse` skips the build and the restarts and runs on the ARSim that is running now. Use it to
  rerun cases you edited while the code is unchanged since the last full run.
- Several files: a wildcard, or a comma-separated list (`-Cases tests/arsim/a.json,tests/arsim/b.json`).
- Output is one table row per expected seam, then `RESULT: GREEN`, `RED`, or `BROKEN`, with exit
  `0`, `1`, or `2`. The table and the RESULT line are the evidence: paste them verbatim.
- A broken row carries its reason; a failed build prints the compiler errors with file and line
  above the table.
- The cases-file format, comparison rules, and parameters live in the help block at the top of
  `tests/arsim/seam-check.ps1`.

## Drive ARSim by hand

These are the steps the seam check runs for each case. Use them when a red row does not explain
itself.

1. `as sim step 1` halts cyclic processing after one tick.
2. `as plc var write <seam>=<v>` while halted; the program sees the value on the next step. as-cli
   2.1.0 takes `<seam> --value <v>` instead (`--value -5` for negatives): `as plc var write --help`
   shows which form yours takes. Write booleans as `TRUE` or `FALSE`.
3. `as sim step <ticks>` returns at once. Poll `as sim step query`: `remainingSteps` is the ticks
   left, `-1` once halted again, `0` when free-running.
4. At `-1`, wait about 1 s, then `as plc var read <seam> <seam> ...`. A read straight after the step
   can still return the value from before it.
5. `as sim step resume` returns to free-running. `as sim step exit` leaves ARSim halted.

Read values come back as text: BOOL as `True` or `False`, integers as digits. A seam that does not
exist comes back as an entry with an `error` text instead of a value.

## Look closer

- Logbook: `as plc logbook read --level error --count 20` reads the system logbook `arlogsys`;
  `as plc logbook read arlogusr` reads the user logbook. Read it before and after a run, so "no new
  errors" can be checked.
- Watch values over free-running time: `as plc var watch start <seams>`, then `watch poll`, then
  `watch stop`. Stop every watch you start.
- `as sim timefactor <-3..+3>` scales free-running time: `0` real time, `-3` 1/1000, `+3` as fast as
  possible. On AS4 keep it at `+2` or lower while connected: `+3` drops the PVI connection on
  Automation Runtime 4.
- Force works on IO-mapped variables (`forceable` is `true` in the JSON of `as plc var read`):
  `as plc var force` takes the same form as `write`; release it with `as plc var unforce <seam>`.
  `as plc var list-forced` shows only forces made in the current CLI session, so release every force
  by name.

## Not yet verified

- IO-mapped inputs: newer as-cli builds reject writing them; on 2.1.0 the I/O image may overwrite a
  written input every cycle (add it to `expect` to see). Force such an input for the scenario and
  release it afterwards. Record what you observed in the PR.
- REAL seams: the text format of REAL values was not observed. Give REAL expectations a `tolerance`.
- AS4 projects use the same commands, but this loop was observed on AS6 only.
