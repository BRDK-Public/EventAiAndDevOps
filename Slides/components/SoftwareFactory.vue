<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Station = {
  number: string
  cx: number
  tag: string
  name: string
  desc?: string
  commands?: string[]
  kind?: 'cli' | 'human'
  outcomes?: boolean
}

const { $clicks } = useSlideContext()

const hallLeft = 140
const hallRight = 960
const teeth = 8
const tripSeconds = 10
const ticketCount = 3
const ticketStart = 40
const ticketWidth = 52
const ticketTravel = 910

const stations: Station[] = [
  { number: '02', cx: 220, tag: 'AGENT', name: 'PULL', desc: 'Pick up the issue. Branch the repo.' },
  { number: '03', cx: 352, tag: 'AGENT', name: 'PLAN', desc: 'Look it up. Post a plan.', commands: ['as-help-mcp', 'br-community-mcp'] },
  { number: '04', cx: 484, tag: 'HUMAN · GATE', name: 'PASS', kind: 'human', outcomes: true },
  { number: '05', cx: 616, tag: 'AGENT', name: 'IMPLEMENT', desc: 'Code + tests, guided by skills and MCP.' },
  { number: '06', cx: 748, tag: 'as CLI', name: 'TEST', commands: ['as build sim', 'as var read'], kind: 'cli' },
  { number: '07', cx: 880, tag: 'AGENT', name: 'REVIEW', desc: 'A fresh agent checks it against the issue.' },
]

const roofPath = computed(() => {
  const toothWidth = (hallRight - hallLeft) / teeth
  let d = `M${hallLeft} 330 V40`
  for (let i = 0; i < teeth; i++) {
    const x0 = hallLeft + i * toothWidth
    d += ` L${x0} 8 L${x0 + toothWidth} 40`
  }
  return `${d} V330`
})

const tickets = Array.from({ length: ticketCount }, (_, i) => ({
  id: 14 + i,
  delay: `${(-i * tripSeconds) / ticketCount}s`,
}))

// Flash each station's lamp when a ticket centre passes underneath it.
function lampDelay(cx: number) {
  const pass = ((cx - ticketStart - ticketWidth / 2) / ticketTravel) * tripSeconds - 0.3
  return `${pass % (tripSeconds / ticketCount)}s`
}

const showInbox = computed(() => $clicks.value >= 1)
const showHall = computed(() => $clicks.value >= 2)
const showGate = computed(() => $clicks.value >= 3)
</script>

<template>
  <div class="software-factory" role="img" aria-label="A software factory: a human files an issue, a build server pulls and plans it, a human passes the plan or sends it back to the issue, the build server implements, tests and reviews it with as CLI, and a human decides on the resulting pull request.">
    <svg class="factory-svg" viewBox="0 0 1140 340" aria-hidden="true">
      <defs>
        <marker id="factoryLoopArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--br-orange)" />
        </marker>
      </defs>
      <line class="factory-floor" x1="0" y1="330" x2="1140" y2="330" />
      <g class="reveal" :class="{ 'is-hidden': !showHall }">
        <path class="factory-hall" :d="roofPath" />
        <path class="factory-loop" d="M880 270 V292 Q880 302 870 302 H626 Q616 302 616 292 V272" marker-end="url(#factoryLoopArrow)" />
        <text class="factory-loop-label" x="748" y="321">FAIL → FIX → RETEST · until the gates pass, or ask a human</text>
        <path class="factory-loop" d="M484 270 V292 Q484 302 474 302 H71 Q61 302 61 292 V272" marker-end="url(#factoryLoopArrow)" />
        <text class="factory-loop-label" x="272" y="321">NOT WHAT WE WANT → BACK TO THE ISSUE</text>
      </g>
    </svg>

    <div class="factory-belt reveal" :class="{ 'is-hidden': !showInbox, 'is-running': showHall }">
      <i class="belt-roller left" /><i class="belt-roller right" />
    </div>

    <div class="factory-inbox reveal" :class="{ 'is-hidden': !showInbox }">
      <div class="factory-card-head"><span>01</span><mdi-account-edit-outline /></div>
      <small>HUMAN · INBOX</small>
      <b>ISSUE</b>
      <p>Describe the need.</p>
    </div>

    <div class="reveal" :class="{ 'is-hidden': !showHall }">
      <div class="factory-hall-label">
        <mdi-server-outline /><b>BUILD SERVER</b>
        <span>as CLI · ARsim · agent harness</span>
      </div>

      <div v-for="station in stations" :key="station.number" class="factory-machine" :class="{ 'is-test': station.kind === 'cli', 'is-human': station.kind === 'human' }" :style="{ left: `${station.cx - 62}px` }">
        <div class="factory-card-head">
          <span>{{ station.number }}</span>
          <mdi-download-network-outline v-if="station.name === 'PULL'" />
          <mdi-clipboard-text-outline v-else-if="station.name === 'PLAN'" />
          <mdi-account-question-outline v-else-if="station.kind === 'human'" />
          <mdi-file-edit-outline v-else-if="station.name === 'IMPLEMENT'" />
          <mdi-test-tube v-else-if="station.name === 'TEST'" />
          <mdi-account-search-outline v-else />
        </div>
        <small>{{ station.tag }}</small>
        <b>{{ station.name }}</b>
        <p v-if="station.desc">{{ station.desc }}</p>
        <code v-for="command in station.commands" :key="command">{{ command }}</code>
        <div v-if="station.outcomes" class="factory-outcomes">
          <span class="merge"><mdi-check-bold /> PASS</span>
          <span class="back"><mdi-undo-variant /> BACK</span>
        </div>
        <div class="factory-arm"><i v-if="showHall" class="factory-lamp" :style="{ animationDelay: lampDelay(station.cx) }" /></div>
      </div>

      <template v-if="showHall">
        <div v-for="ticket in tickets" :key="ticket.id" class="factory-ticket" :style="{ animationDelay: ticket.delay }">
          <span class="as-issue" :style="{ animationDelay: ticket.delay }">#{{ ticket.id }}</span>
          <span class="as-pr" :style="{ animationDelay: ticket.delay }">PR</span>
        </div>
      </template>
    </div>

    <div class="factory-gate reveal" :class="{ 'is-hidden': !showGate }">
      <div class="factory-gate-output">
        <div class="factory-card-head"><span>08</span><mdi-source-pull /></div>
        <small>OUTPUT</small>
        <b>PULL REQUEST</b>
      </div>
      <div class="factory-gate-decision">
        <div class="factory-card-head"><span>09</span><mdi-account-check-outline /></div>
        <small>HUMAN · QUALITY GATE</small>
        <b>DECIDE</b>
        <div class="factory-outcomes">
          <span class="merge"><mdi-check-bold /> MERGE</span>
          <span class="back"><mdi-undo-variant /> SEND BACK</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.software-factory {
  position: relative;
  width: 1140px;
  height: 340px;
  margin: 24px auto 0;
}

.factory-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.reveal {
  transition: opacity 320ms ease, transform 320ms ease;
}

.reveal.is-hidden {
  opacity: 0;
  transform: translateY(10px);
}

.factory-floor {
  stroke: rgba(255, 255, 255, 0.18);
  stroke-width: 1;
}

.factory-hall {
  fill: rgba(255, 122, 0, 0.05);
  stroke: var(--br-orange);
  stroke-width: 1.5;
  stroke-linejoin: round;
}

.factory-loop {
  fill: none;
  stroke: var(--br-orange);
  stroke-width: 2;
  stroke-dasharray: 6 5;
  animation: loop-flow 1.2s linear infinite;
}

.factory-loop-label {
  fill: #d0a16c;
  font: 600 9px 'IBM Plex Mono', monospace;
  text-anchor: middle;
}

.factory-belt {
  position: absolute;
  top: 250px;
  left: 20px;
  width: 950px;
  height: 14px;
  border: 1px solid #59636a;
  border-radius: 7px;
  background: repeating-linear-gradient(90deg, #3b4247 0 11px, #262a2e 11px 22px);
}

.factory-belt.is-running {
  animation: belt-move 0.25s linear infinite;
}

.belt-roller {
  position: absolute;
  top: 1px;
  width: 10px;
  height: 10px;
  border: 2px solid #8f9aa0;
  border-radius: 50%;
  background: var(--ink);
}

.belt-roller.left { left: 1px; }
.belt-roller.right { right: 1px; }

.factory-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #9eabb0;
  font: 600 8px/1 'IBM Plex Mono', monospace;
}

.factory-card-head svg {
  width: 20px;
  height: 20px;
  color: var(--flow-cyan);
}

.software-factory small {
  display: block;
  margin-top: 10px;
  color: #a8b3b8;
  font: 600 7px/1 'IBM Plex Mono', monospace;
}

.software-factory b {
  display: block;
  margin-top: 4px;
  color: #f0f2f2;
  font: 700 20px/0.95 'Barlow Condensed', sans-serif;
}

.software-factory p {
  margin: 6px 0 0;
  color: #b7c0c4;
  font-size: 10px;
  line-height: 1.3;
}

.software-factory code {
  padding: 1px 4px;
  border-radius: 0;
  color: #dbe2e3;
  background: rgba(0, 0, 0, 0.4);
  font: 500 9px/1.2 'IBM Plex Mono', monospace;
}

.factory-inbox {
  position: absolute;
  top: 92px;
  left: 0;
  width: 122px;
  padding: 10px 10px 11px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-top: 3px solid var(--flow-amber);
  background: rgba(230, 173, 86, 0.1);
}

.factory-inbox .factory-card-head svg { color: var(--flow-amber); }
.factory-inbox code { white-space: nowrap; }

.factory-hall-label {
  position: absolute;
  top: 48px;
  left: 158px;
  display: flex;
  width: 784px;
  align-items: center;
  gap: 8px;
}

.factory-hall-label svg {
  width: 18px;
  height: 18px;
  color: var(--br-orange);
}

.factory-hall-label b {
  margin: 0;
  font-size: 16px;
}

.factory-hall-label span {
  margin-left: auto;
  color: #d0a16c;
  font: 600 8px/1 'IBM Plex Mono', monospace;
}

.factory-machine {
  position: absolute;
  top: 74px;
  display: flex;
  width: 124px;
  height: 128px;
  padding: 9px 10px;
  flex-direction: column;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-top: 3px solid var(--flow-cyan);
  background: #1b2023;
}

.factory-machine.is-test {
  border-top-color: var(--br-orange);
}

.factory-machine.is-test .factory-card-head svg { color: var(--br-orange); }

.factory-machine.is-human {
  border-top-color: var(--flow-amber);
  background: #2a2620;
}

.factory-machine.is-human .factory-card-head svg { color: var(--flow-amber); }
.factory-machine .factory-outcomes { margin-top: auto; }

.factory-machine code {
  display: block;
  margin-top: 4px;
  border-left: 2px solid var(--br-orange);
}

.factory-machine code:first-of-type {
  margin-top: auto;
}

.factory-machine:not(.is-test) code {
  border-left-color: var(--flow-cyan);
}

.factory-arm {
  position: absolute;
  top: 100%;
  left: 50%;
  width: 4px;
  height: 20px;
  background: #59636a;
  transform: translateX(-50%);
}

.factory-arm::after {
  position: absolute;
  bottom: -4px;
  left: 50%;
  width: 26px;
  height: 5px;
  content: '';
  background: #8f9aa0;
  transform: translateX(-50%);
}

.factory-lamp {
  position: absolute;
  top: 8px;
  left: 50%;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #3b4247;
  transform: translateX(-50%);
  animation: lamp-flash 3.333s linear infinite;
}

.factory-ticket {
  position: absolute;
  top: 229px;
  left: 40px;
  width: 52px;
  height: 20px;
  opacity: 0;
  border: 1px solid var(--flow-amber);
  background: rgba(230, 173, 86, 0.25);
  animation: ticket-move 10s linear infinite;
}

.factory-ticket span {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #f0f2f2;
  font: 700 9px/1 'IBM Plex Mono', monospace;
  animation: 10s linear infinite;
}

.factory-ticket .as-issue { animation-name: label-out; }
.factory-ticket .as-pr { opacity: 0; animation-name: label-in; }

.factory-gate {
  position: absolute;
  top: 56px;
  left: 980px;
  width: 160px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #1b2023;
}

.factory-gate-output,
.factory-gate-decision {
  padding: 10px 12px;
}

.factory-gate-output {
  border-top: 3px solid var(--flow-green);
  background: rgba(88, 183, 122, 0.1);
}

.factory-gate-output .factory-card-head svg { color: var(--flow-green); }

.factory-gate-decision {
  border-top: 3px solid var(--flow-amber);
  background: rgba(230, 173, 86, 0.1);
}

.factory-gate-decision .factory-card-head svg { color: var(--flow-amber); }

.factory-evidence,
.factory-outcomes {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 8px;
}

.factory-evidence i {
  padding: 3px 6px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #d6dfe1;
  font: normal 500 9px/1 'IBM Plex Mono', monospace;
}

.factory-outcomes span {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 4px 6px;
  font: 600 8px/1 'IBM Plex Mono', monospace;
}

.factory-outcomes svg {
  width: 11px;
  height: 11px;
}

.factory-outcomes .merge {
  color: #8fd8a8;
  background: rgba(88, 183, 122, 0.18);
}

.factory-outcomes .back {
  color: var(--flow-amber);
  background: rgba(230, 173, 86, 0.15);
}

@keyframes belt-move {
  from { background-position-x: 0; }
  to { background-position-x: 22px; }
}

@keyframes loop-flow {
  to { stroke-dashoffset: -11; }
}

@keyframes ticket-move {
  0% { opacity: 0; transform: translateX(0); }
  3% { opacity: 1; }
  90% { border-color: var(--flow-amber); background: rgba(230, 173, 86, 0.25); }
  93% { border-color: var(--flow-green); background: rgba(88, 183, 122, 0.3); }
  97% { opacity: 1; }
  100% { opacity: 0; border-color: var(--flow-green); background: rgba(88, 183, 122, 0.3); transform: translateX(910px); }
}

@keyframes label-out {
  0%, 90% { opacity: 1; }
  93%, 100% { opacity: 0; }
}

@keyframes label-in {
  0%, 90% { opacity: 0; }
  93%, 100% { opacity: 1; }
}

@keyframes lamp-flash {
  0%, 18% { background: var(--br-orange); box-shadow: 0 0 10px var(--br-orange); }
  24%, 100% { background: #3b4247; box-shadow: none; }
}
</style>
