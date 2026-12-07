# Agentic Engineering

How work moves from a human intention to a proven change in the Automation Studio project, with agents doing the implementation inside human-owned rails. Factory vocabulary follows the `software-factory` skill; this file adds only what is specific to this project.

## Language

### Factory

**Software factory**:
A system of agents that turns **Tickets** into pull requests carrying **Evidence**, on a **Runner** we choose. This project's factory runs two **Tasks**: the **Refiner task** and the **Implementer task**.
_Avoid_: Dark factory, auto-dev, AFK pipeline

**Task**:
A kind of work the **Software factory** performs, defined once and run many times.
_Avoid_: Job, workflow, action

**Run**:
One execution of a **Task** on the **Runner**, from its trigger to its finish; it never waits for a human.
_Avoid_: Session

**Runner**:
The machine a **Run** executes on; for this project, the self-hosted Windows build server that can build and simulate the Automation Studio project.
_Avoid_: Build server, host, box

### Work items

**Idea**:
A GitHub issue describing a wanted change in its author's own words, before it is a **Ticket**.
_Avoid_: Feature request, wish, draft ticket

**Ticket**:
A GitHub issue describing one narrow, testable behaviour change.
_Avoid_: Task, story, job

**Ready ticket**:
A **Ticket** a human has approved as fully specified for agent implementation; approval is what triggers the **Implementer task**.
_Avoid_: Approved issue, agent issue

**Impact**:
What a **Ticket** will change once built, stated for operators and for reviewers, so the change can be judged before it is implemented.
_Avoid_: Blast radius, change summary

### Tasks and brakes

**Refiner task**:
The **Task** that turns one **Idea** into a **Ticket** with its **Impact**, asking the author for the decisions it cannot make itself.
_Avoid_: Planner, clarifier, triage bot

**Implementer task**:
The **Task** that turns one **Ready ticket** into one draft pull request, iterating against build and simulation feedback until the **Automated checks** pass.
_Avoid_: Coder, bot, implementer agent

**Automated check**:
A deterministic gate, run independently of the **Implementer task**, that decides whether a pull request may proceed.
_Avoid_: Quality check, gate, agent review

**Evidence**:
The build result, test output, and iteration history attached to a pull request so a human can judge it without re-running anything.
_Avoid_: Proof, report

**HMI check**:
The **Implementer task** looking at its own HMI change in the running simulation and capturing screenshots, which become part of the **Evidence**. It informs the human reviewer; it is not an **Automated check**.
_Avoid_: UI test, visual test
