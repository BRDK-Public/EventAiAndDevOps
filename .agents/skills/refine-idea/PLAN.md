# Plan

The issue body of a Plan outcome. Fill every line; write `none` where a line does not apply.

```markdown
_🧭 Plan written by the Refiner from the original idea at the bottom. Reply in a comment to change it; a maintainer applies `ready-for-agent` when it is right._

## What changes

<two or three sentences: the change as the operator will experience it>

- **You will notice:** …
- **Stays the same:** …
- **Risk to production:** Low | Medium | High, because …
- **Can be undone:** Yes, because … | Partly: …
- **How we will know it works:** <each acceptance criterion in plain words>
- **Reaches the machine:** with the next tagged release after this change merges.

## Technical impact

- **Layers:** Logical: … · HMI: … · Physical configuration: …
- **Programs and task classes:** …
- **Cross-file contracts:** …
- **New Test-Steps:** `'…'` | none (HMI-only)
- **HMI check:** <pages to screenshot> | not applicable
- **Size:** fits one Implementer run | split recommended: 1. … 2. …
- **Assumptions:** …

## Problem

## Desired behaviour

## Acceptance criteria

## Out of scope

## Original idea

> <the author's original text, verbatim, every line quoted>
```

## What changes

Write this section in the author's words, the way an operator would describe the machine: buttons, screens, counters, stopped or producing. File names, variable names and PackML state names belong in `Technical impact`.

- **Risk to production**: High when the change touches motion, the PackML state machine, or anything that can start or stop the machine. Medium when it changes values the operator relies on: counts, recipes, alarms, reports. Low when it changes only what the HMI shows.
- **Can be undone**: Yes when reverting the change restores today's behaviour. Partly when something outlives a revert: a renamed or removed variable that the HMI, an OPC UA client or another system reads, a changed recipe or file format, data already written on the machine.

## Technical impact

- **Layers** and **Programs and task classes**: name each program from the `This Project` section of `AGENTS.md` with its task class, and each HMI page or Physical configuration file the change touches.
- **Cross-file contracts**: every new, renamed or removed identifier that another file or system references, marked `new`, `changed` or `removed`: variables in a program's `hmi` structure and their HMI bindings, mapp Link Element IDs, OPC UA nodes, task names.
- **New Test-Steps**: for PLC behaviour, one Test-Step name per acceptance criterion; the Implementer task writes them first. HMI-only Tickets have none, and `HMI check` names the pages to screenshot.
- **Size**: one Implementer run builds one behaviour change within three builds. When the idea holds several behaviours that are each useful alone, recommend a split with one line per Ticket, in build order.

## Ticket sections

- **Problem**: the author's problem, with today's behaviour in project terms.
- **Desired behaviour**: exact identifiers (program, variable, HMI page, PackML state by name and number), including the decision taken for each edge.
- **Acceptance criteria**: numbered, each observable in ARsim (`as var write` / `as var read` on a named task) or visible on a named HMI page. A PLC change ends with `All existing integration tests still pass.`
- **Out of scope**: what a reader could take the idea to include that this Ticket leaves out.
