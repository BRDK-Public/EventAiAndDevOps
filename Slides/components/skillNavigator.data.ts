export type IssueId = 'shift' | 'slices' | 'smart'
export type GuardrailId = 'architecture' | 'naming' | 'tdd' | 'hmi' | 'safety'
export type Phase = 'plan' | 'build' | 'evaluate'
export type NodeKind = 'start' | 'skill' | 'decision' | 'gate' | 'underneath'
export type Tone = 'ok' | 'bad' | 'warn' | 'accent'

export interface NavOption {
  to: string
  label: string
  when: string
  invokes: string[]
  gives: string
  warning?: string
}

export interface ExampleRow {
  k: string
  v: string
  tone?: Tone
}

export interface NavExample {
  title: string
  kind: 'rows' | 'qa' | 'slices' | 'subagents'
  rows?: ExampleRow[]
  questions?: Array<{ q: string, options: string[], answer: string, note?: string }>
  agents?: Array<{ name: string, task: string }>
  footer?: string
}

export interface NavContext {
  // start: open a new window · add: grow the current window · fresh: new window (unless the job stayed in one window)
  // separate: own session, only `carry` flows back · human: no agent window involved
  mode: 'start' | 'add' | 'fresh' | 'separate' | 'human'
  value: number
  window: string
  carry?: number
  sameWindowAdd?: number
}

export interface NavNode {
  id: string
  kind: NodeKind
  phase: Phase
  row: number
  col: 0 | 1
  label: string
  sub?: string
  title: string
  owner: 'HUMAN' | 'AGENT'
  mode: 'HITL' | 'AFK'
  purpose: string
  gives?: string
  fixes?: string
  check?: string
  evidence?: string
  onReject?: string
  question?: string
  principle?: { name: string, source: string }
  guardrails?: Array<{ id: GuardrailId, note: string }>
  issues: IssueId[]
  validation?: string
  gate?: string
  tools?: string[]
  next?: string
  options?: NavOption[]
  defaultOption?: string
  context: NavContext
  example?: NavExample
}

export interface NavEdge {
  from: string
  to: string
  label?: string
  dashed?: boolean
}

export const ROWS = 15
export const SMART_ZONE_LIMIT = 62

export const phases: Array<{ id: Phase, label: string, mode: string, from: number, to: number }> = [
  { id: 'plan', label: 'PLAN', mode: 'HITL', from: 1, to: 7 },
  { id: 'build', label: 'BUILD', mode: 'AFK', from: 8, to: 12 },
  { id: 'evaluate', label: 'EVALUATE', mode: 'HITL', from: 13, to: 15 },
]

export const costStages: Array<{ label: string, from: number, to: number }> = [
  { label: 'REQUIREMENT', from: 1, to: 4 },
  { label: 'DESIGN', from: 5, to: 7 },
  { label: 'CODE', from: 8, to: 10 },
  { label: 'TEST', from: 11, to: 15 },
]

export const lateStages = ['FAT', 'SAT', 'COMMISSIONING', 'PRODUCTION']

export const guardrails: Record<GuardrailId, { label: string, icon: string }> = {
  architecture: { label: 'Architecture', icon: 'architecture' },
  naming: { label: 'Naming', icon: 'naming' },
  tdd: { label: 'TDD', icon: 'tdd' },
  hmi: { label: 'HMI design', icon: 'hmi' },
  safety: { label: 'Safety', icon: 'safety' },
}

export const issues: Array<{
  id: IssueId
  label: string
  short: string
  headline: string
  body: string
  points: string[]
}> = [
  {
    id: 'shift',
    label: 'Shift left',
    short: 'Validate while it is cheap',
    headline: 'Validation is part of the plan',
    body: 'A misunderstanding costs one question while planning, and a site visit at commissioning. Agents type fast, so a wrong assumption turns into a lot of code before anyone notices. Every checkmark on the left axis is a point where we validate, and most of them sit before the first line of code.',
    points: [
      'Grill and prototype validate the intent',
      'Acceptance criteria are written into the spec',
      'Red test before the code, review before the merge',
    ],
  },
  {
    id: 'slices',
    label: 'Vertical slices',
    short: 'Every ticket runs end to end',
    headline: 'Cut through every layer, hardware included',
    body: 'A horizontal plan builds all PLC logic first, then the HMI, and meets the hardware at FAT, so nothing runs until the end. A vertical ticket is a tracer bullet through HMI, PLC, I/O, hardware and test. It gives feedback on day one and fits one smart zone.',
    points: [
      'One ticket = one observable machine behaviour',
      'Hardware simulated first (ARsim), real at FAT',
      'Blocking edges let subagents run in parallel',
    ],
  },
  {
    id: 'smart',
    label: 'Smart zone',
    short: 'Plan around the context window',
    headline: 'Same model, more context, worse results',
    body: 'Early in a session the agent is sharp. As context grows it gets sloppy, forgets instructions and hallucinates more, typically from ~125-150K tokens, long before the window is full. The gauge on the right of the map shows the window for every step: plan in one window, then give every ticket a fresh one.',
    points: [
      'Plan once: grill → spec → tickets ≈ half a window',
      '/clear or a fresh subagent per ticket',
      'Reviewers only see the diff, not the history',
    ],
  },
]

// Short versions for the problem-intro slide; the long bodies above are used by the full navigator.
export const issueLeads: Record<IssueId, string> = {
  shift: 'A wrong assumption costs one question while planning, and a site visit at commissioning.',
  slices: 'Layer by layer, nothing runs until FAT. Slice by slice, every ticket runs on day one.',
  smart: 'Early in a session the agent is sharp. From ~125K tokens it gets sloppy, long before the window is full.',
}

export const issueSkills: Record<IssueId, string[]> = {
  shift: ['/grill-with-docs', '/prototype', '/to-spec', '/tdd', '/code-review'],
  slices: ['/to-tickets', '/implement-spec', '/tdd', '/codebase-design'],
  smart: ['/handoff', '/clear', '/implement-spec', '/code-review'],
}

export type ProblemId = 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6' | 'P7' | 'P8'

// The eight problems from the workflow dashboard cheat sheet. The three pillars are the answer to them.
export const problems: Array<{ id: ProblemId, title: string, short: string, detail: string }> = [
  { id: 'P1', title: 'Review is still the bottleneck', short: 'Review bottleneck', detail: "Code arrives faster, but people still have to understand and approve it, so delivery doesn't speed up." },
  { id: 'P2', title: 'The codebase gets messier', short: 'Messier codebase', detail: 'Agents work tactically: each ticket passes, but nobody invests in the design. Inconsistent decisions pile up, and people spend a lot of time regaining control.' },
  { id: 'P3', title: 'Agents build horizontally', short: 'Horizontal builds', detail: 'One layer at a time: nothing works until the end, and testing and upkeep get harder.' },
  { id: 'P4', title: 'Wrong intent, passing tests', short: 'Wrong intent', detail: 'Tests written in the same pass as the code share its misunderstanding.' },
  { id: 'P5', title: 'Big tasks hit the dumb zone', short: 'Dumb zone', detail: 'An overloaded context loses constraints and invents things.' },
  { id: 'P6', title: 'Bad decisions go unchallenged', short: 'Unchallenged', detail: 'The agent goes along with a weak idea unless you ask it to push back.' },
  { id: 'P7', title: "The agent doesn't know your workflow", short: 'Your workflow', detail: 'Noisy commits, stray branches, and PRs that are hard to review.' },
  { id: 'P8', title: "The agent doesn't know our platform", short: 'Our platform', detail: "It can't find B&R information, or build, test and validate PLC code." },
]

export const problemById: Record<ProblemId, (typeof problems)[number]> = Object.fromEntries(problems.map(problem => [problem.id, problem])) as Record<ProblemId, (typeof problems)[number]>

export const pillarProblems: Record<IssueId, ProblemId[]> = {
  shift: ['P4', 'P6', 'P1'],
  slices: ['P3', 'P1', 'P2'],
  smart: ['P5', 'P2'],
}

// Which of the eight problems each node helps fix. Follows the dashboard's "fixed by" column.
export const nodeProblems: Record<string, ProblemId[]> = {
  'idea': ['P4'],
  'grill': ['P4', 'P6', 'P2'],
  'settled': ['P4', 'P6'],
  'prototype': ['P4', 'P6'],
  'bigger': ['P5', 'P3'],
  'implement-here': ['P5'],
  'to-spec': ['P4'],
  'to-tickets': ['P3', 'P5', 'P1', 'P2'],
  'review-tickets': ['P3', 'P4'],
  'drive': ['P5'],
  'implement-clear': ['P5', 'P3'],
  'implement-spec': ['P5', 'P3', 'P7'],
  'tdd': ['P4', 'P3'],
  'diagnosing': ['P5', 'P8'],
  'code-review': ['P1', 'P2', 'P4', 'P6'],
  'pr': ['P1', 'P7'],
  'check-evidence': ['P1', 'P4'],
  'inspect': ['P4', 'P8'],
  'merge': ['P1'],
  'retro': ['P2', 'P7'],
  'domain-modeling': ['P2', 'P4'],
  'codebase-design': ['P2', 'P3'],
}

export const costLadder: Array<{ label: string, short: string, cost: number }> = [
  { label: 'REQUIREMENT', short: 'REQ.', cost: 1 },
  { label: 'DESIGN', short: 'DESIGN', cost: 2 },
  { label: 'CODE', short: 'CODE', cost: 4 },
  { label: 'TEST', short: 'TEST', cost: 7 },
  { label: 'FAT', short: 'FAT', cost: 12 },
  { label: 'SAT', short: 'SAT', cost: 18 },
  { label: 'COMMISSIONING', short: 'COMM.', cost: 26 },
  { label: 'PRODUCTION', short: 'PROD.', cost: 34 },
]

export const overview = {
  headline: 'One map from idea to merged PR',
  body: 'Technical skills teach the agent how to operate a tool. Process skills teach it how to engineer. This map shows the whole process: each node is a skill or a human gate, and each diamond is a decision with different skills behind each branch.',
  legend: [
    { kind: 'skill', label: 'Skill the agent runs' },
    { kind: 'decision', label: 'Decision: click it to choose the path' },
    { kind: 'gate', label: 'Human gate: you own it' },
  ],
}

export const exampleTitle = 'BOTTLE MACHINE · AXIS-FAULT RECOVERY'

export const sliceLayers: Array<{ id: string, label: string, detail: string }> = [
  { id: 'hmi', label: 'HMI', detail: 'mappView' },
  { id: 'plc', label: 'PLC LOGIC', detail: 'ST · PackML' },
  { id: 'io', label: 'I/O + MOTION', detail: 'I/O map · McAcpAx' },
  { id: 'hw', label: 'HARDWARE', detail: 'ARsim → FAT' },
  { id: 'test', label: 'TEST', detail: 'unit · sim · HIL' },
]

export const sliceTickets: Array<{ id: string, title: string, cells: Record<string, string> }> = [
  {
    id: 'T-01',
    title: 'Stop and show the fault',
    cells: { hmi: 'Fault banner', plc: 'Aborting → Aborted', io: 'Axis error bit', hw: 'Sim axis fault', test: 'Fault stops line' },
  },
  {
    id: 'T-02',
    title: 'Reject uncapped bottles',
    cells: { hmi: 'Reject counter', plc: 'Reject sequence', io: 'Reject gate output', hw: 'Sim reject gate', test: 'Uncapped → rejected' },
  },
  {
    id: 'T-03',
    title: 'Resume the same batch',
    cells: { hmi: 'Resume + held count', plc: 'Retained count', io: 'Axis re-home', hw: 'Sim power cycle', test: 'Resume ends at 100' },
  },
]

export const zoneBars: Array<{ label: string, value: number, note: string }> = [
  { label: 'PLAN', value: 52, note: 'grill → spec → tickets' },
  { label: 'T-01', value: 34, note: 'fresh implementer' },
  { label: 'T-02', value: 30, note: 'fresh implementer' },
  { label: 'T-03', value: 36, note: 'fresh implementer' },
  { label: 'REVIEW', value: 26, note: 'fresh reviewers' },
  { label: 'ONE WINDOW', value: 91, note: 'everything in one session' },
]

export const nodes: NavNode[] = [
  {
    id: 'idea',
    kind: 'start',
    phase: 'plan',
    row: 1,
    col: 0,
    label: 'IDEA',
    sub: 'intent, not solution',
    title: 'Describe the need',
    owner: 'HUMAN',
    mode: 'HITL',
    purpose: 'Describe the bug or feature as intent and desired outcome, without prescribing the technical solution.',
    gives: 'A feature request the agent can question',
    fixes: 'The agent builds the solution you assumed, not the one you need',
    principle: { name: 'Start from intent', source: 'Pragmatic Programmer' },
    issues: ['shift'],
    next: 'grill',
    context: { mode: 'start', value: 3, window: 'plan window' },
    example: {
      title: 'THE REQUEST',
      kind: 'rows',
      rows: [
        { k: 'PROMPT', v: 'I want the machine to recover from an axis fault and continue the batch after the error has been cleared.', tone: 'accent' },
        { k: 'NOT YET', v: 'Which state? Which bottles? Who acknowledges? What happens to the count?' },
      ],
    },
  },
  {
    id: 'grill',
    kind: 'skill',
    phase: 'plan',
    row: 2,
    col: 0,
    label: '/grill-with-docs',
    title: 'Interview until aligned',
    owner: 'AGENT',
    mode: 'HITL',
    purpose: 'The agent interviews you, branch by branch, until every decision in the plan is resolved and written down.',
    gives: 'Shared understanding + GLOSSARY.md + ADRs (via /domain-modeling)',
    fixes: 'Built the wrong thing: misalignment is the most common failure',
    principle: { name: 'No-one knows exactly what they want', source: 'Pragmatic Programmer' },
    guardrails: [
      { id: 'architecture', note: 'Hard decisions recorded as ADRs' },
      { id: 'naming', note: 'Terms land in GLOSSARY.md' },
      { id: 'safety', note: 'Safety stop ≠ fault stop settled up front' },
    ],
    issues: ['shift', 'smart'],
    validation: 'Intent validated by questions',
    next: 'settled',
    context: { mode: 'add', value: 22, window: 'plan window' },
    example: {
      title: 'GRILL QUESTIONS',
      kind: 'qa',
      questions: [
        { q: 'Hold or reset the batch count after a fault?', options: ['Hold', 'Reset'], answer: 'Hold', note: 'ADR-0003' },
        { q: 'What happens to filled, uncapped bottles?', options: ['Reject', 'Finish', 'Other'], answer: 'Reject' },
        { q: 'Who may acknowledge the fault?', options: ['Operator', 'Technician'], answer: 'Operator' },
      ],
      footer: 'GLOSSARY: fault stop ≠ safety stop ≠ operator stop',
    },
  },
  {
    id: 'settled',
    kind: 'decision',
    phase: 'plan',
    row: 3,
    col: 0,
    label: 'Settled on paper?',
    title: 'Settled on paper?',
    owner: 'HUMAN',
    mode: 'HITL',
    purpose: 'Can every open question be answered by talking, or do you need to see something run before you can decide?',
    question: 'Can the plan be agreed in words?',
    issues: ['shift'],
    options: [
      { to: 'bigger', label: 'YES', when: 'Behaviour can be described and agreed in words', invokes: [], gives: 'Continue planning in the same window' },
      { to: 'prototype', label: 'NO', when: 'You must see a state machine or an HMI to decide', invokes: ['/prototype', '/handoff'], gives: 'Throwaway code that answers one question' },
    ],
    defaultOption: 'bigger',
    context: { mode: 'add', value: 2, window: 'plan window' },
  },
  {
    id: 'prototype',
    kind: 'skill',
    phase: 'plan',
    row: 3,
    col: 1,
    label: '/prototype',
    sub: 'own session',
    title: 'Throwaway code, one question',
    owner: 'AGENT',
    mode: 'HITL',
    purpose: 'Build a throwaway prototype in a separate session to answer one design question, then /handoff the answer back into planning.',
    gives: 'An answer you could see, carried back by /handoff',
    fixes: 'Guessing at a state machine or an operator screen',
    principle: { name: 'Prototype to learn, then throw it away', source: 'Pragmatic Programmer' },
    guardrails: [{ id: 'hmi', note: 'Operator screens tried before they are specified' }],
    issues: ['shift', 'smart'],
    validation: 'Design validated by running it',
    next: 'bigger',
    context: { mode: 'separate', value: 22, window: 'prototype session', carry: 4 },
    example: {
      title: 'PROTOTYPE IN ARSIM',
      kind: 'rows',
      rows: [
        { k: 'QUESTION', v: 'Can we reject uncapped bottles without pausing the filler?' },
        { k: 'BUILT', v: 'Throwaway fault-recovery state machine, simulated axis fault' },
        { k: 'ANSWER', v: 'No: the filler must pause. Recorded as ADR-0004.', tone: 'accent' },
        { k: '/handoff', v: 'Summary back into the planning session, prototype deleted' },
      ],
    },
  },
  {
    id: 'bigger',
    kind: 'decision',
    phase: 'plan',
    row: 4,
    col: 0,
    label: 'Multi-session?',
    title: 'Bigger than one session?',
    owner: 'HUMAN',
    mode: 'HITL',
    purpose: 'Will the work fit in one smart zone, or does it touch several modules and need several fresh windows?',
    question: 'Does it fit one smart zone?',
    issues: ['smart', 'slices'],
    options: [
      { to: 'to-spec', label: 'YES', when: 'Several modules: PLC + HMI + tests, more than one window of work', invokes: ['/to-spec', '/to-tickets'], gives: 'Spec + vertical tickets, each built in a fresh window' },
      { to: 'implement-here', label: 'NO', when: 'A small change you can finish inside one smart zone', invokes: ['/implement'], gives: 'Build right here, no ceremony', warning: 'Take this on a big job and the window runs into the dumb zone' },
    ],
    defaultOption: 'to-spec',
    context: { mode: 'add', value: 2, window: 'plan window' },
  },
  {
    id: 'implement-here',
    kind: 'skill',
    phase: 'build',
    row: 4,
    col: 1,
    label: '/implement',
    sub: 'same window',
    title: 'Build it right here',
    owner: 'AGENT',
    mode: 'AFK',
    purpose: 'For small work: keep going in the same window, where the plan is still in context. It still builds with /tdd and finishes with /code-review.',
    gives: 'A finished change without spec or tickets',
    fixes: 'Ceremony for small work',
    principle: { name: 'Small, deliberate steps', source: 'Pragmatic Programmer' },
    issues: ['smart'],
    next: 'tdd',
    context: { mode: 'add', value: 8, window: 'plan window (same)' },
    example: {
      title: 'WHEN IT FITS, AND WHEN IT DOES NOT',
      kind: 'rows',
      rows: [
        { k: 'SMALL JOB', v: 'Rename an alarm text: one file, one test, done in one window', tone: 'ok' },
        { k: 'BIG JOB', v: 'Axis-fault recovery: plan + build + review in one window → ~90% context', tone: 'bad' },
        { k: 'RESULT', v: 'Watch the gauge: the review runs in the dumb zone', tone: 'warn' },
      ],
    },
  },
  {
    id: 'to-spec',
    kind: 'skill',
    phase: 'plan',
    row: 5,
    col: 0,
    label: '/to-spec',
    title: 'Plan into the issue tracker',
    owner: 'AGENT',
    mode: 'HITL',
    purpose: 'Turn the shared understanding into a spec in the issue tracker: problem, scope, acceptance criteria and the modules involved.',
    gives: 'A spec with acceptance criteria, modules named',
    fixes: 'The plan is lost in a chat window',
    principle: { name: 'Acceptance criteria before code', source: 'Shift left' },
    guardrails: [{ id: 'architecture', note: 'Modules and interfaces named up front' }],
    issues: ['shift'],
    validation: 'Acceptance criteria defined',
    next: 'to-tickets',
    context: { mode: 'add', value: 9, window: 'plan window' },
    example: {
      title: 'SPEC · ISSUE #42',
      kind: 'rows',
      rows: [
        { k: 'INTENT', v: 'Recover from an axis fault without losing the batch.' },
        { k: 'FLOW', v: 'Stop, reject every uncapped bottle, then resume the batch.' },
        { k: 'ACCEPT', v: 'Count holds and the 100-bottle batch completes.', tone: 'accent' },
        { k: 'MODULES', v: 'Main (PackML) · EM_Filler · EM_Capper · EM_Conveyor' },
      ],
    },
  },
  {
    id: 'to-tickets',
    kind: 'skill',
    phase: 'plan',
    row: 6,
    col: 0,
    label: '/to-tickets',
    title: 'Vertical tracer-bullet tickets',
    owner: 'AGENT',
    mode: 'HITL',
    purpose: 'Cut the spec into vertical slices: every ticket goes through every layer and can be proven on its own. Blocking edges form a task graph.',
    gives: 'Independent tickets with blocking edges',
    fixes: 'Horizontal layers: nothing runs until the end',
    principle: { name: 'Tracer bullets', source: 'Pragmatic Programmer' },
    guardrails: [
      { id: 'architecture', note: 'Slices follow module seams' },
      { id: 'tdd', note: 'Every slice has its own test' },
    ],
    issues: ['slices', 'smart'],
    next: 'review-tickets',
    context: { mode: 'add', value: 10, window: 'plan window' },
    example: { title: 'VERTICAL SLICES', kind: 'slices' },
  },
  {
    id: 'review-tickets',
    kind: 'gate',
    phase: 'plan',
    row: 7,
    col: 0,
    label: 'Review tickets',
    sub: 'intent survived?',
    title: 'Did the intent survive?',
    owner: 'HUMAN',
    mode: 'HITL',
    purpose: 'Read the ticket set before any code exists: is the original intent still there, are the unknowns resolved, and which tickets are ready?',
    check: 'Intent intact · unknowns resolved · slices really vertical',
    evidence: 'Spec + ticket set + dependency map',
    onReject: 'Back to /grill-with-docs, or edit the tickets',
    issues: ['shift'],
    validation: 'Plan validated before code',
    next: 'drive',
    context: { mode: 'human', value: 0, window: 'human review' },
    example: {
      title: 'SIGN-OFF',
      kind: 'rows',
      rows: [
        { k: 'T-01', v: 'Stop and show the fault · READY', tone: 'ok' },
        { k: 'T-02', v: 'Reject uncapped bottles · READY', tone: 'ok' },
        { k: 'T-03', v: 'Resume the same batch · BLOCKED BY T-01, T-02' },
        { k: 'CHECK', v: 'Counting continues from the held value to 100', tone: 'accent' },
      ],
    },
  },
  {
    id: 'drive',
    kind: 'decision',
    phase: 'build',
    row: 8,
    col: 0,
    label: 'Drive it yourself?',
    title: 'Drive it yourself?',
    owner: 'HUMAN',
    mode: 'HITL',
    purpose: 'Do you want to steer each ticket, or are the tickets clear enough to let an orchestrator run them with subagents?',
    question: 'Steer each ticket or orchestrate?',
    issues: ['smart', 'slices'],
    options: [
      { to: 'implement-clear', label: 'YES', when: 'New domain, low trust, or you want to learn along the way', invokes: ['/implement', '/clear'], gives: 'One ticket per fresh session, you steer between' },
      { to: 'implement-spec', label: 'NO', when: 'Tickets are clear and trusted: let it run AFK', invokes: ['/implement-spec'], gives: 'Task graph, parallel subagents, one integration branch' },
    ],
    defaultOption: 'implement-spec',
    context: { mode: 'add', value: 0, window: 'plan window' },
  },
  {
    id: 'implement-clear',
    kind: 'skill',
    phase: 'build',
    row: 8,
    col: 1,
    label: '/implement',
    sub: 'one ticket, /clear',
    title: 'One ticket per fresh session',
    owner: 'AGENT',
    mode: 'HITL',
    purpose: 'Work one ticket at a time and run /clear between tickets, so every ticket starts in the smart zone. You stay in the driver seat.',
    gives: 'Each ticket starts sharp; you review between tickets',
    fixes: 'Context rot across tasks',
    principle: { name: 'One task per session', source: 'Smart zone' },
    issues: ['smart', 'slices'],
    next: 'tdd',
    context: { mode: 'fresh', value: 6, window: 'fresh session' },
    example: {
      title: 'SESSION LOG',
      kind: 'rows',
      rows: [
        { k: 'SESSION 1', v: '/implement T-01 → green → /clear', tone: 'ok' },
        { k: 'SESSION 2', v: '/implement T-02 → green → /clear', tone: 'ok' },
        { k: 'SESSION 3', v: '/implement T-03 → in progress' },
      ],
    },
  },
  {
    id: 'implement-spec',
    kind: 'skill',
    phase: 'build',
    row: 9,
    col: 0,
    label: '/implement-spec',
    title: 'Orchestrate the task graph',
    owner: 'AGENT',
    mode: 'AFK',
    purpose: 'Read the tickets as a task graph, start an implementer subagent on every unblocked ticket in its own worktree, and merge green tickets into one integration branch.',
    gives: 'All tickets built in parallel on one integration branch',
    fixes: 'You as the bottleneck',
    principle: { name: 'One task per session', source: 'Smart zone' },
    tools: ['as cli', 'AS-Help MCP'],
    issues: ['smart', 'slices'],
    next: 'tdd',
    context: { mode: 'fresh', value: 8, window: 'orchestrator' },
    example: {
      title: 'SUBAGENTS PER TICKET',
      kind: 'subagents',
      agents: [
        { name: 'AS-HELP MCP', task: 'PLC guidance from the help' },
        { name: 'as CLI', task: 'Build + simulate in ARsim' },
        { name: 'WEB RESEARCH', task: 'Patterns + edge cases' },
        { name: 'HMI AGENT', task: 'Operator feedback on mappView' },
      ],
      footer: 'FRONTIER: T-01, T-02 running in parallel · T-03 blocked',
    },
  },
  {
    id: 'tdd',
    kind: 'skill',
    phase: 'build',
    row: 10,
    col: 0,
    label: '/tdd',
    title: 'Red → green → refactor',
    owner: 'AGENT',
    mode: 'AFK',
    purpose: 'Build every slice test-first at the seams agreed in the plan. Run single tests often and the full suite before reporting done.',
    gives: 'Passing tests that prove behaviour, commit per slice',
    fixes: 'Code that does not work',
    principle: { name: 'Feedback rate is your speed limit', source: 'TDD · Kent Beck' },
    guardrails: [
      { id: 'tdd', note: 'Failing test first, at the agreed seam' },
      { id: 'hmi', note: 'HMI layer tested with Playwright' },
    ],
    tools: ['as cli', 'ARsim', 'AS-Help MCP'],
    gate: 'Build + tests block',
    issues: ['shift', 'slices'],
    validation: 'Behaviour proven by a red test first',
    options: [
      { to: 'code-review', label: 'GREEN', when: 'All tests pass', invokes: ['/code-review'], gives: 'Working code goes to review' },
      { to: 'diagnosing', label: 'UNEXPECTED', when: 'A test fails and nobody knows why', invokes: ['/diagnosing-bugs'], gives: 'A reproduced bug and a failing test' },
    ],
    defaultOption: 'code-review',
    context: { mode: 'fresh', value: 34, window: 'implementer', sameWindowAdd: 30 },
    example: {
      title: 'TEST · T-03',
      kind: 'rows',
      rows: [
        { k: 'GIVEN', v: 'count = 37, axis fault at bottle 38' },
        { k: 'WHEN', v: 'fault cleared, operator presses resume' },
        { k: 'THEN', v: 'batch completes at 100, rejects = 1' },
        { k: 'RED', v: '✗ expected 100, got 63 (count was reset)', tone: 'bad' },
        { k: 'GREEN', v: '✓ 3 / 3 tests pass in ARsim', tone: 'ok' },
      ],
    },
  },
  {
    id: 'diagnosing',
    kind: 'skill',
    phase: 'build',
    row: 10,
    col: 1,
    label: '/diagnosing-bugs',
    sub: 'unexpected failure',
    title: 'Reproduce before you fix',
    owner: 'AGENT',
    mode: 'AFK',
    purpose: 'When something fails unexpectedly: reproduce, minimise, form hypotheses and fix only behind a failing test.',
    gives: 'Root cause + a regression test',
    fixes: 'Guess-and-patch loops',
    principle: { name: 'No fix without a failing test', source: 'TDD' },
    guardrails: [{ id: 'tdd', note: 'The bug becomes a test first' }],
    tools: ['as cli', 'ARsim'],
    issues: ['shift'],
    next: 'tdd',
    context: { mode: 'add', value: 12, window: 'implementer', sameWindowAdd: 12 },
    example: {
      title: 'DIAGNOSIS',
      kind: 'rows',
      rows: [
        { k: 'SYMPTOM', v: 'Resume works in ARsim once, fails the second time' },
        { k: 'REPRO', v: 'Two faults in one batch → count jumps by 1' },
        { k: 'CAUSE', v: 'Reject counter not cleared on second Aborting', tone: 'accent' },
        { k: 'TEST', v: 'two_faults_in_one_batch: red → green', tone: 'ok' },
      ],
    },
  },
  {
    id: 'code-review',
    kind: 'skill',
    phase: 'build',
    row: 11,
    col: 0,
    label: '/code-review',
    title: 'Standards ∥ spec',
    owner: 'AGENT',
    mode: 'AFK',
    purpose: 'Two independent reviewer subagents read the diff: does it follow our coding standards, and does it do what the spec asked? They only see working code.',
    gives: 'Two verdicts + findings fixed by a fresh implementer',
    fixes: 'Drift from your rules and from the intent',
    principle: { name: 'Four-eyes principle', source: 'Fowler: code smells' },
    guardrails: [
      { id: 'architecture', note: 'Module boundaries respected' },
      { id: 'naming', note: 'Standards axis checks naming' },
      { id: 'tdd', note: 'Tests cover the spec, not the code' },
      { id: 'safety', note: 'Flags any change near safety code' },
    ],
    gate: 'CI: lint + architecture checks block',
    issues: ['smart', 'shift'],
    validation: 'Standards + spec reviewed',
    next: 'pr',
    context: { mode: 'fresh', value: 26, window: 'reviewer subagents', sameWindowAdd: 18 },
    example: {
      title: 'REVIEW VERDICTS',
      kind: 'rows',
      rows: [
        { k: 'STANDARDS', v: '✓ naming · ✓ module seams · ✗ direct write to gProductionCount', tone: 'warn' },
        { k: 'SPEC', v: '✓ stop + show fault · ✓ reject uncapped · ✓ resume held count', tone: 'ok' },
        { k: 'FIX', v: '1 finding → fresh implementer → re-run tests' },
      ],
    },
  },
  {
    id: 'pr',
    kind: 'skill',
    phase: 'build',
    row: 12,
    col: 0,
    label: '/pr',
    title: 'Evidence + merge danger',
    owner: 'AGENT',
    mode: 'AFK',
    purpose: 'Mark the pull request ready with a body that shows the change, before/after evidence, and the merge danger: one- or two-way door and blast radius.',
    gives: 'A PR you can judge in minutes',
    fixes: 'You cannot judge the risk',
    principle: { name: 'One-way vs two-way doors', source: 'Reversible decisions' },
    guardrails: [{ id: 'safety', note: 'Safety-related change = one-way door' }],
    issues: ['shift'],
    next: 'check-evidence',
    context: { mode: 'fresh', value: 14, window: 'orchestrator', sameWindowAdd: 6 },
    example: {
      title: 'PULL REQUEST #43',
      kind: 'rows',
      rows: [
        { k: 'SUMMARY', v: 'fault → stop → reject uncapped → resume batch' },
        { k: 'BEFORE', v: 'AXIS_FAULT_RECOVERY fails', tone: 'bad' },
        { k: 'AFTER', v: '3 / 3 tests pass · ARsim recording attached', tone: 'ok' },
        { k: 'DOOR', v: 'Two-way · blast radius: recovery sequence', tone: 'accent' },
      ],
    },
  },
  {
    id: 'check-evidence',
    kind: 'gate',
    phase: 'evaluate',
    row: 13,
    col: 0,
    label: 'Check evidence',
    sub: 'vs intent',
    title: 'Does the evidence prove the intent?',
    owner: 'HUMAN',
    mode: 'HITL',
    purpose: 'Read the PR: do the before/after evidence and the tests prove the original intent and the acceptance criteria, rather than merely passing?',
    check: 'Tests prove intent, not just green · merge danger acceptable',
    evidence: 'PR body · test report · ARsim recording',
    onReject: 'Findings go back to BUILD',
    issues: ['shift'],
    validation: 'Evidence checked against intent',
    options: [
      { to: 'merge', label: 'CONVINCED', when: 'The evidence covers every acceptance criterion', invokes: [], gives: 'Go to the merge decision' },
      { to: 'inspect', label: 'SHOW ME', when: 'You want to see it run before you decide', invokes: [], gives: 'Inspect the machine or the simulation' },
    ],
    defaultOption: 'merge',
    context: { mode: 'human', value: 0, window: 'human review' },
    example: {
      title: 'EVIDENCE VS ACCEPTANCE',
      kind: 'rows',
      rows: [
        { k: 'ACCEPT 1', v: 'Count holds after fault → test resume_continues_from_held_count', tone: 'ok' },
        { k: 'ACCEPT 2', v: 'Uncapped bottles rejected → test uncapped_rejected', tone: 'ok' },
        { k: 'ACCEPT 3', v: 'Batch completes at 100 → ARsim recording', tone: 'ok' },
        { k: 'GAP?', v: 'Power cycle during fault: not tested yet', tone: 'warn' },
      ],
    },
  },
  {
    id: 'inspect',
    kind: 'gate',
    phase: 'evaluate',
    row: 13,
    col: 1,
    label: 'Inspect machine',
    sub: 'optional',
    title: 'See it run',
    owner: 'HUMAN',
    mode: 'HITL',
    purpose: 'Run it in ARsim or on the test rig: does the recovery feel right for the operator?',
    check: 'Operator sees state, intent, alarm and recovery',
    evidence: 'HMI + machine behaviour',
    onReject: 'Findings go back to BUILD',
    guardrails: [
      { id: 'hmi', note: 'Operator can understand and act' },
      { id: 'safety', note: 'Stop on uncertainty' },
    ],
    issues: ['shift'],
    validation: 'Experience validated',
    next: 'merge',
    context: { mode: 'human', value: 0, window: 'human review' },
    example: {
      title: 'ON THE TEST RIG',
      kind: 'rows',
      rows: [
        { k: 'HMI', v: 'Fault banner shows axis + cause + "Resume" button', tone: 'ok' },
        { k: 'MACHINE', v: 'Reject gate fires once per uncapped bottle', tone: 'ok' },
        { k: 'FEEDBACK', v: 'Resume button should be disabled until homing is done', tone: 'warn' },
      ],
    },
  },
  {
    id: 'merge',
    kind: 'decision',
    phase: 'evaluate',
    row: 14,
    col: 0,
    label: 'Merge?',
    sub: 'you own the gate',
    title: 'The accountable merge',
    owner: 'HUMAN',
    mode: 'HITL',
    purpose: 'Only a human can merge. A two-way door with a small blast radius can move fast; a one-way door gets a closer look.',
    question: 'Approve and merge, or send findings back?',
    guardrails: [{ id: 'safety', note: 'One-way doors (safety, recipes, retained data) = human only' }],
    gate: 'Branch protection: human approval required',
    issues: ['shift'],
    options: [
      { to: 'retro', label: 'MERGE', when: 'Evidence proves intent and the risk is acceptable', invokes: [], gives: 'Merged to main' },
      { to: 'tdd', label: 'FINDINGS', when: 'Something is wrong or not proven', invokes: ['/tdd'], gives: 'Findings back to BUILD with a fresh implementer' },
    ],
    defaultOption: 'retro',
    context: { mode: 'human', value: 0, window: 'human gate' },
  },
  {
    id: 'retro',
    kind: 'skill',
    phase: 'evaluate',
    row: 15,
    col: 0,
    label: '/retro',
    title: 'A better environment for the next run',
    owner: 'AGENT',
    mode: 'HITL',
    purpose: 'Read the session and improve the environment: mechanical mistakes become deterministic checks, judgement calls become coding standards, slow searches become navigation pointers.',
    gives: 'Ranked improvements: checks, standards, pointers',
    fixes: 'The same mistake twice',
    principle: { name: 'Continuous improvement', source: 'Kaizen' },
    guardrails: [
      { id: 'naming', note: 'New terms go into the glossary' },
      { id: 'tdd', note: 'Escaped bugs become tests' },
    ],
    issues: ['shift', 'smart'],
    context: { mode: 'fresh', value: 30, window: 'retro session' },
    example: {
      title: 'RETRO OUTPUT',
      kind: 'rows',
      rows: [
        { k: 'CHECK', v: 'Lint rule: no direct writes to gProductionCount', tone: 'accent' },
        { k: 'STANDARD', v: 'Fault handling must retain counters' },
        { k: 'NAVIGATION', v: 'AGENTS.md points to docs/adr/' },
        { k: 'INFORMATION', v: 'Tee ARsim logs to the agent' },
      ],
    },
  },
  {
    id: 'domain-modeling',
    kind: 'underneath',
    phase: 'plan',
    row: 0,
    col: 0,
    label: '/domain-modeling',
    title: 'One language for people and code',
    owner: 'AGENT',
    mode: 'HITL',
    purpose: 'Runs underneath every step: keeps GLOSSARY.md and the ADRs current, so the agent and new colleagues use the same words and do not reopen settled decisions.',
    gives: 'GLOSSARY.md + ADRs in the repo',
    fixes: 'Same thing, five names; decisions argued again',
    principle: { name: 'Ubiquitous language', source: 'Domain-Driven Design' },
    guardrails: [
      { id: 'naming', note: 'Glossary drives variable and type names' },
      { id: 'architecture', note: 'ADRs record the hard decisions' },
    ],
    issues: ['shift'],
    context: { mode: 'human', value: 0, window: 'every window' },
    example: {
      title: 'GLOSSARY.md + ADR',
      kind: 'rows',
      rows: [
        { k: 'BATCH', v: 'An order of N capped bottles · avoid: job, run, lot' },
        { k: 'REJECT', v: 'Remove an uncapped bottle · never counts in the batch' },
        { k: 'FAULT STOP', v: 'PackML Aborting → Aborted · not a safety stop' },
        { k: 'RESUME', v: 'Continue from the held count · avoid: restart' },
        { k: 'ADR-0003', v: 'Retain count on fault · accepted', tone: 'accent' },
      ],
    },
  },
  {
    id: 'codebase-design',
    kind: 'underneath',
    phase: 'build',
    row: 0,
    col: 0,
    label: '/codebase-design',
    title: 'Deep modules, clean seams',
    owner: 'AGENT',
    mode: 'HITL',
    purpose: 'Runs underneath every step: lots of behaviour behind a small interface. Agents accelerate entropy unless the design keeps up.',
    gives: 'Deep modules with seams where tests attach',
    fixes: 'Agents accelerate software entropy',
    principle: { name: 'Deep modules', source: 'A Philosophy of Software Design · Ousterhout' },
    guardrails: [
      { id: 'architecture', note: 'Clear dependencies and ownership' },
      { id: 'tdd', note: 'Seams are where tests attach' },
    ],
    issues: ['slices'],
    context: { mode: 'human', value: 0, window: 'every window' },
    example: {
      title: 'EM_Capper',
      kind: 'rows',
      rows: [
        { k: 'INTERFACE', v: 'Start() · Stop() · Recover()', tone: 'accent' },
        { k: 'HIDES', v: 'Axis, I/O mapping, PackML sub-states' },
        { k: 'SEAM', v: 'Tests drive Recover() in ARsim' },
      ],
    },
  },
]

export const edges: NavEdge[] = [
  { from: 'idea', to: 'grill' },
  { from: 'grill', to: 'settled' },
  { from: 'settled', to: 'bigger', label: 'YES' },
  { from: 'settled', to: 'prototype', label: 'NO' },
  { from: 'prototype', to: 'bigger', label: '/handoff', dashed: true },
  { from: 'bigger', to: 'to-spec', label: 'YES' },
  { from: 'bigger', to: 'implement-here', label: 'NO' },
  { from: 'implement-here', to: 'tdd' },
  { from: 'to-spec', to: 'to-tickets' },
  { from: 'to-tickets', to: 'review-tickets' },
  { from: 'review-tickets', to: 'drive' },
  { from: 'drive', to: 'implement-spec', label: 'NO' },
  { from: 'drive', to: 'implement-clear', label: 'YES' },
  { from: 'implement-clear', to: 'tdd' },
  { from: 'implement-spec', to: 'tdd' },
  { from: 'tdd', to: 'code-review', label: 'GREEN' },
  { from: 'tdd', to: 'diagnosing' },
  { from: 'diagnosing', to: 'tdd' },
  { from: 'code-review', to: 'pr' },
  { from: 'pr', to: 'check-evidence' },
  { from: 'check-evidence', to: 'merge' },
  { from: 'check-evidence', to: 'inspect', dashed: true },
  { from: 'inspect', to: 'merge' },
  { from: 'merge', to: 'retro', label: 'MERGE' },
  { from: 'merge', to: 'tdd', label: 'FINDINGS', dashed: true },
]

export const nodeById: Record<string, NavNode> = Object.fromEntries(nodes.map(node => [node.id, node]))

export function buildPath(choices: Record<string, string>): string[] {
  const path: string[] = []
  const visits: Record<string, number> = {}
  let current: string | undefined = 'idea'
  while (current && path.length < 40) {
    path.push(current)
    visits[current] = (visits[current] ?? 0) + 1
    const node: NavNode = nodeById[current]
    if (node.options?.length) {
      // On a revisit (a loop back), always take the default branch so the path terminates.
      const choice = visits[current] === 1 ? choices[current] : undefined
      current = choice ?? node.defaultOption
    }
    else {
      current = node.next
    }
  }
  return path
}

export interface ContextReading {
  value: number | null
  window: string
  sameWindow: boolean
}

export function contextAlongPath(path: string[]): ContextReading[] {
  let level = 0
  let window = ''
  let sameWindow = false
  return path.map((id) => {
    const node = nodeById[id]
    const ctx = node.context
    if (id === 'implement-here') sameWindow = true
    const stayInWindow = sameWindow && node.phase === 'build'
    switch (ctx.mode) {
      case 'start':
        level = ctx.value
        window = ctx.window
        break
      case 'add':
        level += stayInWindow ? (ctx.sameWindowAdd ?? ctx.value) : ctx.value
        if (!stayInWindow) window = ctx.window
        break
      case 'fresh':
        if (stayInWindow) {
          level += ctx.sameWindowAdd ?? ctx.value
        }
        else {
          level = ctx.value
          window = ctx.window
        }
        break
      case 'separate': {
        const reading = { value: ctx.value, window: ctx.window, sameWindow: false }
        level += ctx.carry ?? 0
        return reading
      }
      case 'human':
        return { value: null, window: ctx.window, sameWindow }
    }
    return { value: Math.min(level, 100), window, sameWindow: stayInWindow }
  })
}

export const longestPathLength = (() => {
  const branchy: Record<string, string> = {
    settled: 'prototype',
    drive: 'implement-clear',
    tdd: 'diagnosing',
    'check-evidence': 'inspect',
    merge: 'tdd',
  }
  return buildPath(branchy).length
})()
