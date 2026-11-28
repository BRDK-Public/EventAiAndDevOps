---
name: automation-studio
description: "Load when a workflow step must specify, research, test, debug, review, or ship B&R Automation Studio behavior. Triggers: acceptance criteria, seam, ARSim, typecheck, AS Help, B&R Community, logbook, PR evidence, transfer, PIP. Do NOT use for Structured Text or C language rules — use structured-text or ansi-c. Do NOT use for task classes, hardware, or I/O mapping changes — use as-physical-config."
metadata:
  argument-hint: "Name the workflow step and the behavior to prove"
compatibility: "Verified on Automation Studio 6.7 with ARSim AR 6.7.8 (PC configuration). Uses as-cli, the B&R AS Help MCP, the B&R Community MCP, and Windows PowerShell 5.1+."
---

# B&R Automation Studio platform

Workflow skills speak in generic verbs: spec, typecheck, test, docs, review, ship. This skill gives
each verb its Automation Studio meaning, so PLC behavior is proven in ARSim on every slice.

Applies to `tests/arsim/**`, the seam cases in specs and tickets, and the evidence block of a PR.

## Vocabulary

| When a workflow skill says | Here it means |
| --- | --- |
| typecheck | `as build` on the active configuration exits `0` |
| test | one case in `tests/arsim/<slice>.json` |
| run the slice's tests | `powershell -NoProfile -ExecutionPolicy Bypass -File tests/arsim/seam-check.ps1 -Cases tests/arsim/<slice>.json` |
| full test suite | `powershell -NoProfile -ExecutionPolicy Bypass -File tests/arsim/seam-check.ps1 -Cases tests/arsim/*.json` |
| docs | AS Help MCP first, B&R Community MCP second |
| standards | the root `AGENTS.md` plus the skill that owns the changed file |

The seam check is [scripts/seam-check.ps1](scripts/seam-check.ps1). Every run builds the project and
restarts ARSim, so it tests the code on disk. Start it with the `powershell` line above from any
shell: it is tested on Windows PowerShell 5.1, and `-ExecutionPolicy Bypass` lets it run where the
machine's policy blocks scripts. When the project has no `tests/arsim/seam-check.ps1`, copy it there
once and commit it, so reviewers and CI run the same file.

Five words carry this skill:

- **seam**: a variable a case writes or reads: a task interface variable (`Task:var`) or a global the
  spec names. Behavior is observed at seams; function-block internals stay out of cases.
- **green / red**: the case ran; every seam matched / at least one seam differs from its expected value.
- **broken**: the case could not run: build error, ARSim not in RUN, connect failure, unknown seam,
  timeout. A broken result proves nothing; repair the setup until the case runs red or green.
- **tight**: time moves only through `as sim step`, so a case gives the same result on every run.
- **evidence**: the exact command, its verbatim output, and the project, configuration, AR version,
  and commit it ran on.

## Non-negotiable rules

1. Online commands target ARSim on `127.0.0.1`. A transfer to any other address, `as build pip`, and
   any write to a real controller need an explicit go-ahead in this conversation that names the
   target. Tool access alone is not permission.
2. Expected values come from the spec, AS Help, or a measurement the human supplied. Running the code
   under test produces actual values only.
3. One machine runs one ARSim, and every seam-check run replaces it. Parallel agents take turns on
   the seam check.
4. Finish every online session clean: forces released, watches stopped, `as sim step resume`, then
   `as plc disconnect`. The seam check does the last two itself.
5. Report each result with its true state. Red and green are claims about behavior; broken is a claim
   about the setup.

## Required tools

`as help <command>` is the source of truth for flags; read it before the first use of a command. Add
`--format json` when you parse the output.

| Need | Command |
| --- | --- |
| Project and active configuration | `as project status` |
| AS generation | the `.apj` header: `<?AutomationStudio Version="6.7.2.9" WorkingVersion="6.7"?>` |
| CPU and AR version per configuration | `as config list` |
| Task class of a program | `<TaskClass Name="Cyclic#N">` in `Physical/<config>/<cpu>/Cpu.sw` |
| Ticks per task cycle | `as hardware read <cpu>`: `Cyclic<N>Duration` ÷ `SystemTick` |
| Seam prefix of a program | `as plc var resolve-task <program>` → `taskName` (task names are cut to 10 characters) |
| typecheck | `as build` (exit `0` = success) |
| Run seam cases | the seam check, started as in Vocabulary (exit `0` green, `1` red, `2` broken) |
| Runtime errors | `as plc logbook read --level error` |
| Platform facts | AS Help MCP: `search_help`, then `get_page_by_id` |
| Field experience | B&R Community MCP: `search_community`, then `get_topic` |

## Reference routing

| Read this | When |
| --- | --- |
| [acceptance-criteria.md](references/acceptance-criteria.md) | Writing a spec, acceptance criteria, or tickets for PLC behavior |
| [arsim-loop.md](references/arsim-loop.md) | Writing or running seam cases, or stepping, forcing, watching, or reading the logbook in ARSim |
| [research.md](references/research.md) | Looking anything up in AS Help or B&R Community, or recording a platform decision |
| [evidence.md](references/evidence.md) | Writing the PR evidence block, reviewing a change, or preparing a transfer or PIP |

## Change workflow

### 1. Orient (every step)

Run `as project status`, `as config list`, and `as sim status`, and read the `.apj` header.
Done when you can state the project, AS generation, active configuration, CPU, AR version, and ARSim
state. Help content, libraries, and CLI behavior differ between AS4 and AS6: carry the generation
into every lookup and every evidence block. An unreachable ARSim service interface needs no action:
the seam check builds and starts ARSim itself.

### 2. The branch for the current workflow step

| Workflow step | Do | Done when |
| --- | --- | --- |
| Specify (`/to-spec`, `/to-tickets`) | Turn each acceptance criterion into seam cases: given, ticks, expect. | Every criterion names its seams, ticks, and expected values, or carries `hardware-only` with its reason; every ticket names its cases file. |
| Research | Search AS Help for the generation in use, then B&R Community for field reports. | Every platform fact the change relies on cites an AS Help page ID; every community lead is confirmed in help or ARSim, or labelled unverified. |
| Prove (`/tdd`, `/implement`, `/implement-spec`) | Write the case. Declare its seam variables so the project builds, and run it red. Implement, and run it green. | The slice's cases file runs green, `as build` exits `0`, and the full suite runs green before the ticket closes. |
| Debug (`/diagnosing-bugs`) | Read the logbook, then reproduce the bug as a case before changing code. | A case that runs red on the bug and green on the fix is committed with the fix. |
| Review (`/code-review`) | In a fresh context, rerun every cases file the PR lists, and check each B&R API use against AS Help. | Every evidence row is reproduced, or the difference is reported. |
| Ship (`/pr`, deploy) | Add the evidence block to the PR. Transfer or build a PIP only after the go-ahead in rule 1. | The PR carries the evidence block; every transfer names its target and its approval. |

A case that runs broken during Prove usually means a seam variable is not declared yet or the task
name is wrong; fix that first, because red has to come from behavior.

## Delegation boundaries

- `.st`, `.var`, and `.typ` code belongs to `structured-text`; C sources belong to `ansi-c`.
- Task classes, cycle times, hardware, and I/O mapping belong to `as-physical-config`.
- mapp components belong to their mapp skill.
- The process itself (grilling, specs, tickets, TDD, review, PR) belongs to the workflow skills; this
  skill supplies the platform meaning of their verbs.

## Completion gate

- [ ] `as build` exits `0` on the active configuration.
- [ ] Every acceptance criterion in scope has a green case, or a `hardware-only` tag with its reason.
- [ ] The full suite ran green on the final commit.
- [ ] Every force you set is released by name, and `as plc var list-forced` reports `count: 0`.
- [ ] `as plc logbook read --level error` shows no entry newer than the run, or each one is explained.
- [ ] ARSim is free-running (`as sim step query` returns `0`) and disconnected.
- [ ] `git status` shows only the intended changes.
- [ ] Every claim in the summary or PR is backed by evidence.
