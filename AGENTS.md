# AGENTS.md

This repository is a B&R Automation Studio project. This file owns the
project architecture, global invariants, and routing rules. Implementation procedures belong to the
named Agent Skill that owns the files or operation.

## Skill Prerequisites

This template expects the `as-skills` plugin to be installed and enabled, and the `as` command-line
tool (`as-cli`) to be available on `PATH` for command-backed workflows. Before relying on a named
skill, verify that the host can discover it. If a required skill or the CLI is unavailable, report
that prerequisite and do not invent schema details, hardware metadata, or project-editing
procedures. The CLI requires Windows and a compatible local Automation Studio installation.
When running as the software factory's Implementer task, follow **Software Factory** below instead
of stopping on a missing plugin skill.

Each skill is an entry point. Invoke the owning skill first and follow that skill's own routing
instructions for any additional material; do not pre-load unrelated skill content.

## This Project

The Automation Studio project root is `DevOps/DevOpsDemo/` (`DevOpsDemo.apj`). Every `Logical/`,
`Physical/`, and `tests/arsim/` path in this file is relative to it; run `as` there. `Slides/`
(Slidev deck) and `AI/` are not part of the PLC project.

- AS 6.7 (`6.7.1.5`); technology packages mappMotion 6.7.2, mappView 6.7.0, OpcUaCs 6.6.1.
- One configuration, `Config1`, CPU `X20CP1686X`.
- PackML filling line. Programs (each `local.st` holds `_INIT`/`_CYCLIC`; `producing.st`,
  `alarm.st`, `modules.st` split the cyclic logic):
  - Cyclic#1: `Main` (`Logical/Main/Main`, plus `simulation.st`), `EM_Conveyo` (`Logical/EM_Conveyor/EM_Conveyor`),
    `EM_Filler`, `EM_Capper`.
  - Cyclic#3: `Update` and `userfiles` (`Logical/Services/`, `Main.st`), `RevInfo` (`revInfo.st`).
- Own libraries (ANSI C/C++): `BrdkPackML` 3.0.3 on top of `PackMLCore` 2.0.3, each with a
  `README.md` and `CHANGELOG.md`.
- mapp Links: `Physical/Config1/X20CP1686X/mappMotion/Config_1.axis` defines `gAxis_Conveyor`
  (used in `EM_Conveyor/modules.st`) and `gAxis_Capper` (used in `EM_Capper/modules.st`).
- HMI: mapp View visualization `HD_LS1` (`Logical/mappView/HD_LS1`).
- Existing tests in `tests/`: pytest ARSim integration (`test_machine_sim.py`, also
  `run-integration-tests.ps1`) and Playwright HMI tests against `http://127.0.0.1:81`. CI in
  `.github/workflows/build-test-release.yml` builds, runs them, and creates the PIP.

## Project Architecture

- `Logical/` is the hardware-independent application. It owns programs, libraries, data types,
  variables, data objects, documentation, and logical mapp View resources.
- `Physical/<Configuration>/Hardware.hw` owns the hardware topology for one configuration.
- Resources below `Physical/<Configuration>/<CPU>/` bind the logical application to a target. They
  own CPU software and task assignment, I/O and PV mapping, security, connectivity, and technology
  configuration.
- `Binaries/`, `Diagnosis/`, and `Temp/` are generated or build output, never source.

The main dependency direction is:

`Logical source -> CPU software assignment -> hardware/technology configuration -> runtime`

Keep identifiers and references consistent across these layers. A logical program does not execute
until Physical software configuration assigns it as a task, and a mapped variable is valid only
when its referenced hardware channel and PLC variable both exist.

## mapp Technology Components

Any Physical technology configuration for a mapp component — mapp Motion `.axis`, mapp 6D
assembly/layout, mapp Trak assembly/sector/shuttle/process point, or a mapp Services
AlarmX/Audit/UserX/Recipe/IO component, etc. — creates a global link variable once the project builds.
B&R calls this the mapp Link, named after the component's `Element ID`.

- Never redeclare that variable in `Global.var`.
- Reference it from Structured Text with `ADR(<Element ID>)`, wired to the function block's `MpLink`
  parameter or the domain-specific name for it, such as `Axis`, `Assembly`, or `ProcessPoint`.
- The address may be taken once into a reusable reference/definition variable and passed to
  subsequent function blocks. It must originate from the exact `Element ID`.
- Treat every `Element ID` as a cross-file contract: application code and every configuration file
  that references it must use the exact same spelling and case.
- This applies to mapp component links. OPC UA nodes, Access and Security roles/users, mapp View
  registration, and text configuration are also exact cross-file references, but follow the
  owning skill's rules for those objects.

## Global Invariants

These apply to every task regardless of which skill is loaded.

- Make the smallest change at the source layer that owns the behavior. Do not patch generated
  output or unrelated files.
- Preserve the existing project, package, namespace, and configuration structure.
- When adding, removing, renaming, or moving an Automation Studio object, update the owning
  `Package.pkg` or program descriptor in the same change.
- Treat configured element IDs, task names, hardware instance names, PV paths, role names, and
  visualization IDs as cross-file contracts. Do not invent or silently rename them.
- Never invent module types, versions, channel names, property IDs, XML nodes, or allowed values.
  Use the installed Automation Studio metadata through the owning skill and the `as` CLI where the
  command supports the needed query.
- Never commit credentials. When creating or editing a `.user` file, leave `Password` empty or
  absent and require manual password setup in Automation Studio. Treat role assignments,
  certificates, ACLs, exposed write access, and remote connectivity as security-sensitive changes.
- Do not modify user-specific or machine-specific settings unless the task explicitly requires it.
- State assumptions when requirements or installed-version metadata do not determine the answer, and
  ask the user to confirm.

## Skill Routing

Skills are distributed through the `as-skills` Agent Skills plugin. Route by the exact file path,
file ending, or operation below. **Invoke the skill name shown in the table.**

### Application code

| Skill | Owns |
| --- | --- |
| `structured-text` | `Logical/**/*.st`, `Logical/**/*.var`, and `Logical/**/*.typ`; IEC 61131-3 application code and declarations. |
| `ansi-c` | `Logical/**/*.c`, `Logical/**/*.h`, and `Logical/**/ANSIC.prg`; ANSI C POUs. |

### Physical configuration and connectivity

| Skill | Owns |
| --- | --- |
| `as-physical-config` | `Physical/<Configuration>/Hardware.hw`; `Physical/<Configuration>/<CPU>/**/*.{sw,iom,vvm,per}`; and `Physical/<Configuration>/<CPU>/AccessAndSecurity/UserRoleSystem/**/*.{role,user}`. |
| `opcua-connectivity` | `Physical/<Configuration>/<CPU>/Connectivity/OpcUaCs/**/*.{uacfg,uadcfg,uad}`; OPC UA server, address space, security, certificates, aliases, and ACLs. |

### mapp View HMI

| Skill | Owns |
| --- | --- |
| `mappview` | `Logical/**/mappView/**/*.{vis,layout,page,content,binding,eventbinding,eventscript,styles,tmx}` and `Physical/<Configuration>/<CPU>/mappView/**/*.{vis,layout,page,content,binding,eventbinding,eventscript,styles,tmx,mappviewcfg}`. |

### Motion

| Skill | Owns |
| --- | --- |
| `mappmotion-axis-basic` | `Physical/<Configuration>/<CPU>/mappMotion/**/*.{axis,purevaxcfg}` plus the Logical axis-control code that references those objects. |
| `mapprobotics` | mapp Robotics configuration, MotionST robot programs, IEC robot control, runtime diagnostics, clearance validation, and Scene Viewer evidence. |
| `mapp6d` | `Physical/<Configuration>/<CPU>/mapp6D/**/*.{assembly6d,layout6d}`; ACOPOS 6D configuration and control. |
| `mapptrak` | `Physical/<Configuration>/<CPU>/mappMotion/**/*.{assembly,assemblyfeature,processpoint,sector,shuttlestereotype}`; ACOPOStrak/mapp Trak topology, stations, shuttles, and routing. |
| `supertrak-control` | SuperTrak control, StCom interfaces, cyclic timing, sequencing, and diagnostics. |

### mapp Services

Each feature owns its own file endings. A feature consuming another feature's data does not become
the owner of that data; invoke the skill for the feature's own files.

| Skill | Owns |
| --- | --- |
| `mpservices-alarmx` | `Physical/<Configuration>/<CPU>/mappServices/**/*.{mpalarmxcore,mpalarmxlist,mpalarmxhistory}`; AlarmX definitions, lifecycle, and reactions. |
| `mpservices-audit` | `Physical/<Configuration>/<CPU>/mappServices/**/*.{mpaudittrail,mpauditquery,mpauditfilter}`; event recording, queries/filters, custom events, and Audit-side OPC UA events. |
| `mpservices-io` | `Physical/<Configuration>/<CPU>/mappServices/**/*.mpio` plus runtime `.ar`/`.io` import/template files; runtime hardware import, mappings, restore, and event 1200. |
| `mpservices-recipe` | `Physical/<Configuration>/<CPU>/mappServices/**/*.{mprecipexml,mprecipecsv}`; recipe components, registered process variables, file formats, and load/save behavior. |
| `mpservices-userx` | `Physical/<Configuration>/<CPU>/mappServices/**/*.{mpuserx,mpuserxlogin,mpuserxmapping,mpuserxsign}`; UserX users, roles, sessions, signatures, imports, and UserX audit events. |

### Verification and delivery

| Skill | Owns |
| --- | --- |
| `automation-studio` | `tests/arsim/**`; seam cases in specs and tickets; ARSim seam checks; AS Help and B&R Community research; PR evidence; transfer and PIP preparation. |

### Handoffs

- IEC 61131-3 declarations in `.st`, `.var`, or `.typ` belong to `structured-text`; ANSI C declarations and
  source belong to `ansi-c`.
- `.axis` and `.purevaxcfg` belong to `mappmotion-axis-basic`; mapp Trak configuration endings in
  the same `mappMotion` folder belong to `mapptrak`.
- mapp Robotics configuration, frames, tools, workspaces, ObjectHierarchy, TrackingPath, MotionST,
  IEC robot control, runtime diagnostics, and clearance validation belong to `mapprobotics`. Select
  the focused reference that matches the current concern.
- mapp 6D endings belong to `mapp6d`
- SuperTrak/StCom work belongs to `supertrak-control`.
- OPC UA configuration endings belong to `opcua-connectivity`; the PLC variable itself belongs to
  `structured-text` or `ansi-c`, and basic `Role.role`/`User.user` definitions belong to
  `as-physical-config`.
- mapp View HMI project files belong to `mappview`.
- A feature's `MpLink` consumer does not transfer ownership of the feature configuration. Invoke the
  configuration-owning skill and the code-owning skill when a change crosses both layers.
- Proving behavior in ARSim, PR evidence, transfers, and PIPs belong to `automation-studio`; the
  code under test stays with its owning skill.

## `as` Command-Line Tool

Use the installed `as` command instead of recalling project metadata or hand-editing structural
configuration. Run from inside the project, or pass `--project <path.apj>`. Use `--format json` when
the result must be parsed.  
Use `as help [COMMAND]` for a list of available commands, their subcommands, their parameters, and their usage.

| Operation | Command family |
| --- | --- |
| Build, rebuild, clean, ARSim, RUC/PIP | `as build`, `as build rebuild`, `as build clean`, `as build sim`, `as build ruc`, `as build pip --output <dir>` |
| Transfer to a PLC | `as transfer online --ip <IP>` |
| Add a logical task or library | `as logical add StProgram <Name> --parent <Pkg>`, `as logical add AnsicProgram <Name> --parent <Pkg>`, `as library add <Name> [VERSION]` |
| Discover technology-package schemas | `as config schema list [<package>]`, then `as config schema read <.ending>` |
| Read or set project configuration properties | `as config read -f <path>`, `as config set -f <path> "Group/ID=value"` |
| Inspect project hardware | `as hardware module list`, `as hardware read <Module>`, `as hardware io-mappings <Module>`, `as hardware connections <Module>` |
| Set supported project hardware properties | `as hardware set <Module> "ID=value"` |
| Inspect CPU software and all configuration files | `as config cpu`, `as config scan <cpuDir>`, `as config search <dir> <keyword>` |
| mapp View authoring | `as mappview template`, `as mappview theme`, `as mappview widget`, `as mappview binding`, `as mappview eventbinding` |
| Symbol intelligence | `as symbol scopes`, `as symbol search <query>`, `as symbol resolve-path <path> --scope <scope>`, `as symbol members <path> --scope <scope>` |

## Change Workflow

1. Read this file and identify the owning skill by exact path, ending, or operation.
2. Invoke the owning skill name before editing. If the change crosses layers, invoke every owning skill.
3. Establish identifiers and installed-version metadata that constrain the change.
4. Change the smallest owning source surface and all required registrations/references together.
5. Run the narrowest useful validation before broadening the change.

For source or configuration behavior changes, use `as build` on the active configuration by default;
build all configurations only when the change can affect them. Seam checks install the build in ARSim
on `127.0.0.1` (`automation-studio`); transfer to a controller only when explicitly requested.
Documentation-only and customization-only changes do not require an Automation Studio build; validate
their syntax, links, scopes, and internal consistency instead.

## Branches, Commits, and PRs

- `main` changes only through pull requests. Branch off an up-to-date `main` as
  `feature/<issue>-<slug>`, e.g. `feature/42-capper-torque-alarm`.
- `/implement` commits to the current branch, so create the feature branch before invoking it.
- Commits follow Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`,
  optional scope such as `feat(capper):`) and reference the issue in the body: `Refs #<issue>`.
- Open the PR into `main` with `Closes #<issue>` in the body and the ARSim evidence block from
  `automation-studio`.

## Software Factory

You are the **Implementer task** when Copilot cloud agent was assigned a `ready-for-agent` issue by
`.github/workflows/assign-implementer.yml`. Vocabulary is in `GLOSSARY.md`. You run unattended on the
self-hosted Windows runner `BUILDSERVER`; nobody answers questions mid-run, so record assumptions in
the PR instead of asking.

- **Skills.** `copilot-setup-steps.yml` copies the `as-skills` plugin into `.agents/skills/`. If an
  owning skill is still missing, continue with this file's rules and the existing code as examples,
  and list the missing skill under Evidence. Never commit the copied skill folders.
- **Branch.** Work on the `copilot/*` branch the agent creates; it replaces the `feature/<issue>-<slug>`
  convention for factory runs.
- **Test first.** When the ticket changes PLC behaviour, write its acceptance criteria as a new
  `Test-Step` in `DevOps/DevOpsDemo/tests/run-integration-tests.ps1` (and mirror it in
  `tests/test_machine_sim.py`) before changing PLC code, using the names the ticket's Technical
  impact lists when it has one. Always add **new** `Test-Step` blocks with
  unique names: the Automated check runs only the Test-Steps a PR adds. HMI-only tickets need no
  new Test-Step.
- **Loop: build only.** From `DevOps/DevOpsDemo/`, compile with exactly this command:
  `Remove-Item Env:NoDefaultCurrentDirectoryInExePath -ErrorAction SilentlyContinue; .\as.exe build`.
  Your shell sets that variable, which breaks the mappView widget build ("operable program or batch
  file" and a missing `buildReport.json`). Do **not** run `run-integration-tests.ps1` and do not
  start ARsim except for the HMI check below: the Automated check runs your new Test-Steps
  on the PR, and the full suite runs in the CI/CD pipeline. Do **at most 3** builds. When the build
  has 0 errors, or after the third failed build, stop changing code and open the PR.
- **HMI check.** Only when the ticket changes the mapp View HMI and the build has 0 errors, confirm
  the change in the running HMI once, from `DevOps/DevOpsDemo/`:
  1. `.\tests\hmi-sim.ps1 start` builds the simulation, starts ARsim, waits for the HMI on
     `http://127.0.0.1:81` and prints the HMI evidence folder (`C:\factory-evidence\<branch>`).
  2. Use the `playwright-cli` command (run `playwright-cli --help` for usage):
     `playwright-cli open http://127.0.0.1:81 --browser=chrome`, then `snapshot` and
     `click <ref>` to reach the changed page. Check the change is visible, then
     `screenshot --filename=<evidence folder>\<nn>-<page>.png` for each changed page.
  3. `playwright-cli close`, then **always** `.\tests\hmi-sim.ps1 stop`, even after a failure.

  Never commit screenshots; the Automated check posts them to the PR and the issue. Use one
  attempt only: if the HMI check fails, record why under Evidence and open the PR anyway.
- **Pull request.** Always end with a draft PR into `main` whose body contains `Closes #<issue>`
  and this Evidence block, filled from the last build:

  ```markdown
  ## Evidence
  - Result: BUILD OK | BUILD FAILED
  - Builds used: <n>/3
  - Build: <as build result line, e.g. "0 errors, 27 warnings">
  - New Test-Steps: <names, or none (HMI-only)>; verified by the Automated check on this PR
  - HMI check: <what you saw on which page, and the screenshot file names, or not applicable>
  - Impact vs plan: <matches the ticket's Technical impact, or each deviation and why; not applicable without one>
  - Assumptions and missing skills: <list, or none>
  ```

- **Out of bounds.** Do not edit `.github/`, `AGENTS.md`, `GLOSSARY.md`, `.agents/`, or `Slides/`;
  the factory's own instructions change only through human review. Never run `as transfer`, never
  touch `C:\ReleaseServer`, and never create tags or releases.

## Documentation Lookup

- The B&R Automation Studio Help Server (`mcp_b_r_automatio_*` tools) is the primary source for
  function blocks, error codes, hardware specifications, and valid XML schema.
- Use the B&R community forum (`br-community` tools) as a fallback for practical examples when the
  Help Server is insufficient.

## Agent skills

### Issue tracker

GitHub Issues in `BRDK-Public/EventAiAndDevOps` via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
