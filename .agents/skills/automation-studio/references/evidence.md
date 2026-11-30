# Evidence, review, and shipping

Use when writing the PR (`/pr`), reviewing a change (`/code-review`), or preparing a transfer or a
PIP.

## The evidence block

Add this to the PR description. Fill every line from command output of this commit.

````markdown
## Evidence (B&R)

- Project `<name>` · AS `<Version from the .apj header>` · configuration `<config>` · CPU `<cpu>` · AR `<arVersion from as plc connect>`
- Commit `<sha>`
- typecheck: `as build` → exit 0, <n> warnings

### Seam check

`powershell -NoProfile -ExecutionPolicy Bypass -File tests/arsim/seam-check.ps1 -Cases tests/arsim/*.json`

```text
<the table and the RESULT line, verbatim>
```

### Criteria

| Criterion | Proven by | State |
| --- | --- | --- |
| <criterion from the spec> | `<file>.json` › <case name> | green |
| <criterion> | hardware-only: <reason>; checked at <commissioning step> | open |

### Platform facts relied on

- <fact> (AS Help: <page title>, <page ID>)

### Gate

- Forces: all released by name, `as plc var list-forced` count 0 · logbook: no new errors (or: <entry> — <explanation>) · ARSim resumed and disconnected
````

## Reviewing a change

Review in a fresh context, so the implementation's reasoning does not steer the verdict.

1. Check out the PR head, then run Orient.
2. `as build` exits `0`.
3. Run the seam check on every cases file the PR lists, and compare each row with the PR's table. A
   row that differs is a finding, whatever its color.
4. Read each case against the spec: expected values match the criterion, ticks match the stated
   times, and every criterion has a case or a `hardware-only` reason.
5. Check each B&R library call and configuration element the diff adds against AS Help for the
   generation in use.
6. Report on two axes, as `/code-review` does: Standards (`AGENTS.md` and the owning skill) and Spec
   (every criterion proven, nothing unrequested added).

## Transfer and PIP

Both leave ARSim, so they wait for an explicit go-ahead in this conversation that names the target.

- Before a transfer, record the target IP, its state from `as plc connect --ip <ip>` (`cpuState`,
  `arVersion`), and the approval, in the PR or the conversation.
- `as build pip` requires simulation to be off for the CPU. `as sim disable` turns it off and stops
  ARSim, then cleans the build unless you pass `--no-clean`. Check `git status` afterwards and commit
  or revert what it changed.
- Install modes and package options: `as help transfer` and `as help build pip`.
