<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import {
  type IssueId,
  type NavEdge,
  type NavNode,
  SMART_ZONE_LIMIT,
  buildPath,
  contextAlongPath,
  edges,
  exampleTitle,
  guardrails,
  issues,
  nodeById,
  nodeProblems,
  nodes,
  phases,
  problemById,
  sliceLayers,
  sliceTickets,
} from './skillNavigator.data'

const CLICK_KEY = 'skill-tree'

interface Slot { lane: 1 | 2, branch: boolean, col: number }

// Two lanes read left → right: PLAN on top, BUILD → EVALUATE below. Side branches drop under their parent.
const layout: Record<string, Slot> = {
  'idea': { lane: 1, branch: false, col: 1 },
  'grill': { lane: 1, branch: false, col: 2 },
  'settled': { lane: 1, branch: false, col: 3 },
  'prototype': { lane: 1, branch: true, col: 3 },
  'bigger': { lane: 1, branch: false, col: 4 },
  'implement-here': { lane: 1, branch: true, col: 4 },
  'to-spec': { lane: 1, branch: false, col: 5 },
  'to-tickets': { lane: 1, branch: false, col: 6 },
  'review-tickets': { lane: 1, branch: false, col: 7 },
  'drive': { lane: 2, branch: false, col: 1 },
  'implement-clear': { lane: 2, branch: true, col: 1 },
  'implement-spec': { lane: 2, branch: false, col: 2 },
  'tdd': { lane: 2, branch: false, col: 3 },
  'diagnosing': { lane: 2, branch: true, col: 3 },
  'code-review': { lane: 2, branch: false, col: 4 },
  'pr': { lane: 2, branch: false, col: 5 },
  'check-evidence': { lane: 2, branch: false, col: 6 },
  'inspect': { lane: 2, branch: true, col: 6 },
  'merge': { lane: 2, branch: false, col: 7 },
  'retro': { lane: 2, branch: false, col: 8 },
}

const G = {
  width: 1190,
  height: 500,
  colW: 147,
  nodeW: 128,
  mainH: 92,
  branchH: 66,
  loopX: 1174,
  loopY: 10,
  lanes: { 1: { main: 26, branch: 142 }, 2: { main: 266, branch: 382 } } as Record<1 | 2, { main: number, branch: number }>,
  levelA: 220,
  levelB: 234,
  levelC: 248,
  underTop: 462,
}

const colX = (col: number) => (col - 1) * G.colW
const colCx = (col: number) => colX(col) + G.nodeW / 2
const colRight = (col: number) => colX(col) + G.nodeW
const gapMid = (col: number) => colX(col) - (G.colW - G.nodeW) / 2
const slotTop = (slot: Slot) => (slot.branch ? G.lanes[slot.lane].branch : G.lanes[slot.lane].main)
const slotH = (slot: Slot) => (slot.branch ? G.branchH : G.mainH)
const slotCy = (slot: Slot) => slotTop(slot) + slotH(slot) / 2
const slotBottom = (slot: Slot) => slotTop(slot) + slotH(slot)
const mainCy = (lane: 1 | 2) => G.lanes[lane].main + G.mainH / 2

const bands = [
  { id: 'plan', left: -8, top: 18, width: colRight(7) + 16, height: 198 },
  { id: 'build', left: -8, top: 258, width: colRight(5) + 8 + (G.colW - G.nodeW) / 2, height: 198 },
  { id: 'evaluate', left: gapMid(6), top: 258, width: colRight(8) + 8 - gapMid(6), height: 198 },
]

const bandLabels = [
  { id: 'plan', label: 'PLAN', mode: 'HITL', note: 'Human in the loop: decide what to build', left: colX(1), top: G.lanes[1].branch },
  { id: 'build', label: 'BUILD', mode: 'AFK', note: 'Agent works alone in fresh windows', left: colX(4), top: G.lanes[2].branch },
  { id: 'evaluate', label: 'EVALUATE', mode: 'HITL', note: 'Human in the loop: judge the evidence', left: colX(7), top: G.lanes[2].branch },
]

const { $clicks, $clicksContext } = useSlideContext()

const choices = ref<Record<string, string>>({})
const popupId = ref<string | null>(null)

const path = computed(() => buildPath(choices.value))
const readings = computed(() => contextAlongPath(path.value))
const clicks = computed(() => Math.max(0, $clicks.value ?? 0))
const step = computed(() => (clicks.value > 0 ? Math.min(clicks.value - 1, path.value.length - 1) : -1))
const stepId = computed(() => (step.value >= 0 ? path.value[step.value] : null))
const stepNode = computed(() => (stepId.value ? nodeById[stepId.value] : null))
const popupNode = computed(() => (popupId.value ? nodeById[popupId.value] : null))
const visited = computed(() => new Set(path.value.slice(0, step.value + 1)))
const onPath = computed(() => new Set(path.value))
const isCustomPath = computed(() => Object.keys(choices.value).length > 0)

const pathPairs = computed(() => path.value.slice(1).map((id, index) => `${path.value[index]}>${id}`))
const donePairs = computed(() => new Set(pathPairs.value.slice(0, Math.max(step.value, 0))))
const pathPairSet = computed(() => new Set(pathPairs.value))

// Context reading per node: the latest visit up to the current step, otherwise the first visit on the path.
const nodeContext = computed(() => {
  const map: Record<string, number | null> = {}
  path.value.forEach((id, index) => {
    if (!(id in map) || index <= step.value) map[id] = readings.value[index].value
  })
  return map
})

function readingFor(id: string | null) {
  if (!id) return null
  const index = step.value >= 0 && path.value[step.value] === id ? step.value : path.value.indexOf(id)
  return index >= 0 ? readings.value[index] : null
}

const stepReading = computed(() => readingFor(stepId.value))
const popupReading = computed(() => readingFor(popupId.value))

const parentDecision = computed(() => {
  const node = popupNode.value
  if (!node || onPath.value.has(node.id)) return null
  return nodes.find(candidate => candidate.options?.some(option => option.to === node.id)) ?? null
})

const stepLabel = computed(() => (step.value < 0
  ? 'OVERVIEW'
  : `STEP ${String(step.value + 1).padStart(2, '0')}/${String(path.value.length).padStart(2, '0')}`))

const instanceId = `st-${Math.random().toString(36).slice(2, 8)}`

if ($clicksContext.isMounted) $clicksContext.maxMap.set(CLICK_KEY, path.value.length)
else ($clicksContext.register as (el: string, info: unknown) => void)(CLICK_KEY, { delta: 0, max: path.value.length })
watch(() => path.value.length, value => $clicksContext.maxMap.set(CLICK_KEY, value))

watch(clicks, () => {
  popupId.value = null
})

// Keep the presenter and audience windows in sync when the mouse changes the path or opens a popup.
let channel: BroadcastChannel | null = null
let applyingRemote = false
function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape' && popupId.value) popupId.value = null
}
onMounted(() => {
  window.addEventListener('keydown', onKey)
  if (typeof BroadcastChannel === 'undefined') return
  channel = new BroadcastChannel(CLICK_KEY)
  channel.onmessage = (event: MessageEvent) => {
    applyingRemote = true
    choices.value = event.data.choices ?? {}
    popupId.value = event.data.popupId ?? null
    queueMicrotask(() => { applyingRemote = false })
  }
})
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  channel?.close()
  if ($clicksContext.isMounted) $clicksContext.unregister(CLICK_KEY)
})
watch([choices, popupId], () => {
  if (applyingRemote || !channel) return
  channel.postMessage({ choices: { ...choices.value }, popupId: popupId.value })
}, { deep: true })

function release(event?: Event) {
  (event?.currentTarget as HTMLElement | null)?.blur()
}

function openPopup(id: string, event?: Event) {
  release(event)
  popupId.value = id
}

function closePopup(event?: Event) {
  release(event)
  popupId.value = null
}

function choose(nodeId: string, to: string, event?: Event) {
  release(event)
  const node = nodeById[nodeId]
  const next = { ...choices.value }
  if (node.defaultOption === to) delete next[nodeId]
  else next[nodeId] = to
  choices.value = next
}

function routeThrough(event?: Event) {
  const parent = parentDecision.value
  const node = popupNode.value
  if (!parent || !node) return
  choose(parent.id, node.id, event)
}

function resetPath(event?: Event) {
  release(event)
  choices.value = {}
  popupId.value = null
}

function chosenOption(node: NavNode) {
  return choices.value[node.id] ?? node.defaultOption
}

function nodeStyle(id: string) {
  const slot = layout[id]
  return { left: `${colX(slot.col)}px`, top: `${slotTop(slot)}px`, width: `${G.nodeW}px`, height: `${slotH(slot)}px` }
}

function nodeClasses(node: NavNode) {
  return [
    `is-${node.kind}`,
    `is-phase-${node.phase}`,
    {
      'is-branch': layout[node.id]?.branch,
      'is-current': node.id === stepId.value,
      'is-inspected': node.id === popupId.value,
      'is-visited': visited.value.has(node.id) && node.id !== stepId.value,
      'is-off-path': !onPath.value.has(node.id),
    },
  ]
}

function labelSize(node: NavNode) {
  if (node.kind === 'decision' || node.kind === 'gate' || node.kind === 'start') return 'is-sans'
  if (node.label.length > 14) return 'is-xlong'
  if (node.label.length > 12) return 'is-long'
  return ''
}

function kindTag(node: NavNode) {
  if (node.kind === 'start') return 'START'
  if (node.kind === 'decision') return 'YOU DECIDE'
  if (node.kind === 'gate') return 'YOU CHECK'
  return 'SKILL'
}

function exitArrow(from: string, to: string) {
  const a = layout[from]
  const b = layout[to]
  if (b.lane === a.lane && b.branch && !a.branch && b.col === a.col) return '↓'
  if (b.lane === a.lane && b.branch === a.branch && b.col === a.col + 1) return '→'
  return '↺'
}

function edgeGeometry(edge: NavEdge): { d: string, label?: { x: number, y: number, anchor?: string } } {
  const a = layout[edge.from]
  const b = layout[edge.to]
  const key = `${edge.from}>${edge.to}`
  switch (key) {
    case 'prototype>bigger':
      return { d: `M${colRight(a.col)} ${slotCy(a)} H${gapMid(b.col)} V${mainCy(1) + 1}` }
    case 'implement-here>tdd':
      return { d: `M${colCx(a.col)} ${slotBottom(a)} V${G.levelA} H${colCx(b.col) - 16} V${G.lanes[2].main}` }
    case 'review-tickets>drive':
      return { d: `M${colCx(a.col)} ${slotBottom(a)} V${G.levelB} H${colCx(b.col)} V${G.lanes[2].main}` }
    case 'implement-clear>tdd':
      return { d: `M${colRight(a.col)} ${slotCy(a)} H${gapMid(b.col)} V${mainCy(2) + 1}` }
    case 'inspect>merge':
      return { d: `M${colRight(a.col)} ${slotCy(a)} H${gapMid(b.col)} V${mainCy(2) + 1}` }
    case 'tdd>diagnosing':
      return {
        d: `M${colCx(a.col) - 12} ${slotBottom(a)} V${slotTop(b)}`,
        label: { x: colCx(a.col) + 18, y: (slotBottom(a) + slotTop(b)) / 2 + 3, anchor: 'start' },
      }
    case 'diagnosing>tdd':
      return { d: `M${colCx(a.col) + 12} ${slotTop(a)} V${slotBottom(b)}` }
    case 'merge>tdd':
      return {
        d: `M${colCx(a.col)} ${slotTop(a)} V${G.levelC} H${colCx(b.col) + 16} V${slotTop(b)}`,
        label: { x: (colCx(a.col) + colCx(b.col)) / 2, y: G.levelC - 4 },
      }
  }
  if (a.branch === b.branch && a.lane === b.lane) {
    const y = slotCy(a)
    return { d: `M${colRight(a.col)} ${y} H${colX(b.col)}` }
  }
  const x = colCx(a.col)
  return {
    d: `M${x} ${slotBottom(a)} V${slotTop(b)}`,
    label: { x: x + 7, y: (slotBottom(a) + slotTop(b)) / 2 + 3, anchor: 'start' },
  }
}

function edgeLabel(edge: NavEdge) {
  const option = nodeById[edge.from].options?.find(candidate => candidate.to === edge.to)
  return option?.label ?? edge.label
}

const edgeRender = computed(() => edges
  .map((edge) => {
    const key = `${edge.from}>${edge.to}`
    const geometry = edgeGeometry(edge)
    return {
      ...edge,
      key,
      geometry,
      text: geometry.label ? edgeLabel(edge) : undefined,
      onPath: pathPairSet.value.has(key),
      done: donePairs.value.has(key),
    }
  })
  .sort((left, right) => Number(left.onPath) - Number(right.onPath)))

const retroLoop = `M${colRight(8)} ${mainCy(2)} H${G.loopX} V${G.loopY} H${colCx(1)} V${G.lanes[1].main}`
const retroLoopActive = computed(() => stepId.value === 'retro')

const gaugeValue = computed(() => stepReading.value?.value ?? null)
const gaugeOverflow = computed(() => (gaugeValue.value ?? 0) > SMART_ZONE_LIMIT)

function issueLabel(id: IssueId) {
  return issues.find(issue => issue.id === id)?.label ?? id
}

function phaseLabel(node: NavNode) {
  if (node.kind === 'underneath') return 'ALWAYS · UNDERNEATH'
  const phase = phases.find(candidate => candidate.id === node.phase)!
  return `${phase.label} · ${node.mode}`
}

function oneLiner(node: NavNode) {
  if (node.kind === 'decision') return node.question ?? node.purpose
  if (node.kind === 'gate') return node.check
  return node.gives
}
</script>

<template>
  <section class="skill-tree" aria-label="Skill decision tree: idea to merged PR">
    <div class="st-canvas" :style="{ width: `${G.width}px`, height: `${G.height}px` }">
      <div
        v-for="band in bands"
        :key="band.id"
        class="st-band"
        :class="`is-${band.id}`"
        :style="{ left: `${band.left}px`, top: `${band.top}px`, width: `${band.width}px`, height: `${band.height}px` }"
      ></div>

      <div
        v-for="band in bandLabels"
        :key="`${band.id}-label`"
        class="st-band-label"
        :class="`is-${band.id}`"
        :style="{ left: `${band.left}px`, top: `${band.top}px`, width: `${G.colW + G.nodeW}px`, height: `${G.branchH}px` }"
      >
        <b>{{ band.label }}<i>{{ band.mode }}</i></b>
        <span>{{ band.note }}</span>
      </div>

      <svg class="st-wires" :viewBox="`0 0 ${G.width} ${G.height}`" :width="G.width" :height="G.height" aria-hidden="true">
        <defs>
          <marker :id="`${instanceId}-arrow`" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L8 4 L0 8 z" class="st-arrow" />
          </marker>
          <marker :id="`${instanceId}-arrow-on`" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L8 4 L0 8 z" class="st-arrow is-on" />
          </marker>
        </defs>
        <path
          class="st-wire st-retro-loop"
          :class="{ 'is-active': retroLoopActive }"
          :d="retroLoop"
          :marker-end="`url(#${instanceId}-arrow${retroLoopActive ? '-on' : ''})`"
        />
        <text
          class="st-loop-label"
          :class="{ 'is-active': retroLoopActive }"
          :transform="`translate(${G.loopX + 9} ${(G.loopY + mainCy(2)) / 2}) rotate(90)`"
          text-anchor="middle"
        >/RETRO → NEXT RUN STARTS BETTER</text>
        <path
          v-for="edge in edgeRender"
          :key="edge.key"
          class="st-wire"
          :class="{ 'is-on-path': edge.onPath, 'is-done': edge.done, 'is-dashed': edge.dashed }"
          :d="edge.geometry.d"
          :marker-end="`url(#${instanceId}-arrow${edge.onPath ? '-on' : ''})`"
        />
        <template v-for="edge in edgeRender" :key="`${edge.key}-label`">
          <text
            v-if="edge.text && edge.geometry.label"
            class="st-edge-label"
            :class="{ 'is-on-path': edge.onPath }"
            :x="edge.geometry.label.x"
            :y="edge.geometry.label.y"
            :text-anchor="edge.geometry.label.anchor ?? 'middle'"
          >{{ edge.text }}</text>
        </template>
      </svg>

      <button
        v-for="node in nodes.filter(candidate => layout[candidate.id])"
        :key="node.id"
        type="button"
        class="st-node"
        :class="nodeClasses(node)"
        :style="nodeStyle(node.id)"
        :aria-label="`${node.label}: ${node.title}. Open details`"
        @click.stop="openPopup(node.id, $event)"
      >
        <span class="st-node-top">
          <span class="st-node-icon" aria-hidden="true">
            <mdi-lightbulb-on-outline v-if="node.kind === 'start'" />
            <i v-else-if="node.kind === 'decision'" class="st-diamond"></i>
            <mdi-account-outline v-else-if="node.kind === 'gate'" />
            <mdi-robot-outline v-else />
          </span>
          <span class="st-node-kind">{{ kindTag(node) }}</span>
          <mdi-shield-lock-outline v-if="node.gate" class="st-node-lock" aria-hidden="true" />
          <span v-if="nodeContext[node.id] != null" class="st-node-ctx" :class="{ 'is-over': (nodeContext[node.id] ?? 0) > SMART_ZONE_LIMIT }">
            {{ nodeContext[node.id] }}%
          </span>
        </span>
        <b class="st-node-label" :class="labelSize(node)">{{ node.label }}</b>
        <span v-if="node.kind === 'decision'" class="st-node-exits">
          <span v-for="option in node.options" :key="option.to" :class="{ 'is-chosen': chosenOption(node) === option.to }">
            {{ option.label }} {{ exitArrow(node.id, option.to) }}
          </span>
        </span>
        <small v-else class="st-node-sub">{{ node.sub ?? node.title }}</small>
        <i
          v-if="nodeContext[node.id] != null"
          class="st-node-bar"
          :class="{ 'is-over': (nodeContext[node.id] ?? 0) > SMART_ZONE_LIMIT }"
          :style="{ width: `${nodeContext[node.id]}%` }"
        ></i>
      </button>

      <div class="st-underneath" :style="{ top: `${G.underTop}px`, width: `${colRight(8)}px` }">
        <span class="st-underneath-label">ALWAYS UNDERNEATH</span>
        <button
          v-for="id in ['domain-modeling', 'codebase-design']"
          :key="id"
          type="button"
          class="st-under-node"
          :class="{ 'is-inspected': popupId === id }"
          @click.stop="openPopup(id, $event)"
        >
          <mdi-robot-outline /><b>{{ nodeById[id].label }}</b><span>{{ nodeById[id].title }}</span>
        </button>
      </div>
    </div>

    <!-- bottom strip: one line about the current step + the context window -->
    <div class="st-caption">
      <div class="st-caption-main">
        <div class="st-caption-top">
          <span class="st-step">{{ stepLabel }}</span>
          <span class="st-path-kind" :class="{ 'is-custom': isCustomPath }">{{ isCustomPath ? 'YOUR PATH' : 'DEFAULT PATH' }}</span>
          <button type="button" class="st-reset" :disabled="!isCustomPath" @click.stop="resetPath($event)">
            <mdi-restore /> RESET
          </button>
          <span class="st-caption-hint"><mdi-cursor-default-click-outline /> Click any box for details</span>
        </div>
        <Transition name="st-fade" mode="out-in">
          <div v-if="stepNode" :key="stepNode.id + step" class="st-caption-step">
            <span class="st-caption-label" :class="`is-${stepNode.kind}`">{{ stepNode.label }}</span>
            <span class="st-caption-text">{{ oneLiner(stepNode) }}</span>
            <span class="st-caption-issues">
              <span v-for="issue in stepNode.issues" :key="issue" class="st-issue" :class="`is-${issue}`">{{ issueLabel(issue) }}</span>
              <span v-for="id in nodeProblems[stepNode.id] ?? []" :key="id" class="st-problem" :title="problemById[id].title">{{ id }}</span>
            </span>
          </div>
          <div v-else key="overview" class="st-legend">
            <span><i class="st-swatch"><mdi-robot-outline /></i>Skill the agent runs</span>
            <span><i class="st-swatch is-decision"><i class="st-diamond"></i></i>Decision you own · exits show the branches</span>
            <span><i class="st-swatch is-gate"><mdi-account-outline /></i>Gate you check</span>
          </div>
        </Transition>
      </div>

      <div class="st-window" :class="{ 'is-overflow': gaugeOverflow, 'is-empty': gaugeValue === null }">
        <div class="st-window-head">
          <span>CONTEXT WINDOW<small v-if="stepReading">· {{ stepReading.window }}</small></span>
          <b>{{ gaugeValue === null ? '—' : `${gaugeValue}%` }}</b>
        </div>
        <div class="st-window-bar">
          <div class="st-window-smart" :style="{ width: `${SMART_ZONE_LIMIT}%` }"><span>SMART ZONE</span></div>
          <div class="st-window-dumb"><span>DUMB ZONE</span></div>
          <div class="st-window-fill" :style="{ width: `${gaugeValue ?? 0}%` }"></div>
          <div class="st-window-mark" :style="{ left: `${SMART_ZONE_LIMIT}%` }"><span>125K</span></div>
        </div>
      </div>
    </div>

    <!-- details popup -->
    <Transition name="st-pop">
      <div v-if="popupNode" class="st-backdrop" @click.self="closePopup($event)">
        <article class="st-popup" :class="`is-${popupNode.kind}`" role="dialog" :aria-label="popupNode.title">
          <header class="st-popup-top">
            <span class="st-chip" :class="`is-phase-${popupNode.phase}`">{{ phaseLabel(popupNode) }}</span>
            <span class="st-chip" :class="`is-owner-${popupNode.owner.toLowerCase()}`">
              <mdi-account-outline v-if="popupNode.owner === 'HUMAN'" /><mdi-robot-outline v-else />{{ popupNode.owner }}
            </span>
            <span v-if="popupReading && popupReading.value !== null" class="st-chip st-context" :class="{ 'is-over': popupReading.value > SMART_ZONE_LIMIT }">
              {{ popupReading.value }}% · {{ popupReading.window }}
            </span>
            <span v-if="!onPath.has(popupNode.id)" class="st-chip is-off">NOT ON YOUR PATH</span>
            <button type="button" class="st-close" aria-label="Close details" @click.stop="closePopup($event)"><mdi-close /></button>
          </header>

          <div class="st-popup-head" :class="`is-${popupNode.kind}`">
            <span v-if="popupNode.kind === 'skill' || popupNode.kind === 'underneath'" class="st-command">{{ popupNode.label }}</span>
            <h2 class="st-title">{{ popupNode.kind === 'decision' ? popupNode.question : popupNode.title }}</h2>
            <p class="st-purpose">{{ popupNode.purpose }}</p>
          </div>

          <div class="st-popup-body">
            <div class="st-popup-main">
              <div v-if="popupNode.kind === 'decision'" class="st-options">
                <button
                  v-for="option in popupNode.options"
                  :key="option.to"
                  type="button"
                  class="st-option"
                  :class="{ 'is-chosen': chosenOption(popupNode) === option.to }"
                  @click.stop="choose(popupNode.id, option.to, $event)"
                >
                  <span class="st-option-head">
                    <b>{{ option.label }} {{ exitArrow(popupNode.id, option.to) }}</b>
                    <em>{{ chosenOption(popupNode) === option.to ? 'ON YOUR PATH' : 'TAKE THIS PATH' }}</em>
                  </span>
                  <span class="st-option-row"><i>WHEN</i>{{ option.when }}</span>
                  <span class="st-option-row"><i>YOU GET</i>{{ option.gives }}</span>
                  <span class="st-option-skills">
                    <span v-for="skill in option.invokes" :key="skill" class="st-cmd">{{ skill }}</span>
                    <span v-if="!option.invokes.length" class="st-cmd is-muted">→ {{ nodeById[option.to].label }}</span>
                  </span>
                  <span v-if="option.warning" class="st-option-warning"><mdi-alert-circle-outline />{{ option.warning }}</span>
                </button>
              </div>

              <template v-else-if="popupNode.kind === 'gate'">
                <div class="st-card is-accent"><span class="st-label"><mdi-check-circle-outline />YOU CHECK</span><p>{{ popupNode.check }}</p></div>
                <div v-if="popupNode.evidence" class="st-card"><span class="st-label"><mdi-gift-outline />EVIDENCE YOU GET</span><p>{{ popupNode.evidence }}</p></div>
                <div v-if="popupNode.onReject" class="st-card"><span class="st-label"><mdi-close-circle-outline />ON REJECT</span><p>{{ popupNode.onReject }}</p></div>
              </template>

              <template v-else>
                <div class="st-card is-accent"><span class="st-label"><mdi-gift-outline />YOU GET</span><p>{{ popupNode.gives }}</p></div>
                <div v-if="popupNode.fixes" class="st-card"><span class="st-label"><mdi-alert-circle-outline />PROBLEM IT FIXES</span><p>{{ popupNode.fixes }}</p></div>
              </template>

              <div v-if="popupNode.principle" class="st-card">
                <span class="st-label"><mdi-book-open-variant />PRINCIPLE</span>
                <p>{{ popupNode.principle.name }} <small>{{ popupNode.principle.source }}</small></p>
              </div>

              <div v-if="popupNode.options?.length && popupNode.kind !== 'decision'" class="st-next">
                <span class="st-label">NEXT</span>
                <button
                  v-for="option in popupNode.options"
                  :key="option.to"
                  type="button"
                  class="st-next-option"
                  :class="{ 'is-chosen': chosenOption(popupNode) === option.to }"
                  @click.stop="choose(popupNode.id, option.to, $event)"
                >
                  <b>{{ option.label }}</b><span>{{ option.when }}</span>
                </button>
              </div>

              <button v-if="parentDecision" type="button" class="st-route" @click.stop="routeThrough($event)">
                <mdi-map-marker-path /> ROUTE THE PATH THROUGH HERE <small>sets "{{ parentDecision.label }}"</small>
              </button>

              <div v-if="popupNode.validation || popupNode.gate" class="st-strip">
                <span v-if="popupNode.validation" class="is-validation"><mdi-check-circle-outline />{{ popupNode.validation }}</span>
                <span v-if="popupNode.gate" class="is-gate"><mdi-shield-lock-outline />{{ popupNode.gate }}</span>
              </div>
            </div>

            <div class="st-popup-side">
              <div v-if="popupNode.example" class="st-example">
                <div class="st-example-head"><span>{{ exampleTitle }}</span><b>{{ popupNode.example.title }}</b></div>
                <div v-if="popupNode.example.kind === 'rows'" class="st-rows">
                  <div v-for="row in popupNode.example.rows" :key="row.k" class="st-row" :class="row.tone ? `is-${row.tone}` : ''">
                    <b>{{ row.k }}</b><span>{{ row.v }}</span>
                  </div>
                </div>
                <div v-else-if="popupNode.example.kind === 'qa'" class="st-qa">
                  <div v-for="item in popupNode.example.questions" :key="item.q" class="st-qa-item">
                    <span class="st-qa-q">{{ item.q }}</span>
                    <span class="st-qa-options">
                      <span v-for="option in item.options" :key="option" :class="{ 'is-answer': option === item.answer }">{{ option }}</span>
                      <em v-if="item.note">{{ item.note }}</em>
                    </span>
                  </div>
                </div>
                <div v-else-if="popupNode.example.kind === 'slices'" class="st-slices">
                  <span class="st-slices-corner">LAYER</span>
                  <span v-for="ticket in sliceTickets" :key="ticket.id" class="st-slices-ticket"><b>{{ ticket.id }}</b>{{ ticket.title }}</span>
                  <template v-for="layer in sliceLayers" :key="layer.id">
                    <span class="st-slices-layer">{{ layer.label }}</span>
                    <span v-for="ticket in sliceTickets" :key="`${ticket.id}-${layer.id}`" class="st-slices-cell" :class="{ 'is-hw': layer.id === 'hw' }">{{ ticket.cells[layer.id] }}</span>
                  </template>
                </div>
                <div v-else-if="popupNode.example.kind === 'subagents'" class="st-subagents">
                  <span v-for="agent in popupNode.example.agents" :key="agent.name"><b>{{ agent.name }}</b><small>{{ agent.task }}</small></span>
                </div>
                <div v-if="popupNode.example.footer" class="st-example-footer">{{ popupNode.example.footer }}</div>
              </div>

              <div v-if="popupNode.guardrails?.length" class="st-guardrails">
                <span class="st-label"><mdi-shield-check-outline />YOUR GUARDRAILS HERE</span>
                <span v-for="rail in popupNode.guardrails" :key="rail.id" class="st-guardrail">
                  <b>{{ guardrails[rail.id].label }}</b><small>{{ rail.note }}</small>
                </span>
              </div>

              <div v-if="popupNode.tools?.length" class="st-tools">
                <span class="st-label"><mdi-tools />TECHNICAL SKILLS</span>
                <span v-for="tool in popupNode.tools" :key="tool" class="st-cmd">{{ tool }}</span>
              </div>

              <div class="st-solves">
                <span class="st-label">PILLARS</span>
                <span v-for="issue in popupNode.issues" :key="issue" class="st-issue" :class="`is-${issue}`">
                  <mdi-arrow-left-bold-outline v-if="issue === 'shift'" />
                  <mdi-view-column-outline v-else-if="issue === 'slices'" />
                  <mdi-brain v-else />{{ issueLabel(issue) }}
                </span>
              </div>
              <div v-if="nodeProblems[popupNode.id]?.length" class="st-fixes">
                <span class="st-label">FIXES</span>
                <span v-for="id in nodeProblems[popupNode.id]" :key="id" class="st-fix"><i class="st-problem">{{ id }}</i>{{ problemById[id].short }}</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </Transition>
  </section>
</template>

<style scoped>
.skill-tree {
  --st-panel: #121517;
  --st-line: rgba(255, 255, 255, 0.13);
  --st-muted: #7e888e;
  --st-human: #84cf8a;
  --st-agent: #9c7cff;
  --st-decision: #e6ad56;
  --st-accent: #ff7a00;
  --st-shift: #50c2c5;
  --st-slices: #f2d04c;
  --st-smart: #ff6fb5;
  --st-bad: #e0675a;
  --st-good: #7fd39a;
  position: relative;
  display: flex;
  width: 1190px;
  height: 598px;
  margin: 8px 0 0 -25px;
  flex-direction: column;
  gap: 10px;
  color: #e7ecee;
  font-family: 'IBM Plex Sans', sans-serif;
}

button {
  font: inherit;
  color: inherit;
  cursor: pointer;
}

/* ---------- canvas ---------- */
.st-canvas {
  position: relative;
  flex: none;
}

.st-band {
  position: absolute;
  border: 1px solid rgba(132, 207, 138, 0.14);
  background: rgba(132, 207, 138, 0.04);
}

.st-band.is-build {
  border-color: rgba(156, 124, 255, 0.2);
  background: rgba(156, 124, 255, 0.06);
}

.st-band-label {
  position: absolute;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  padding-left: 4px;
}

.st-band-label b {
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: rgba(132, 207, 138, 0.9);
  font: 700 30px/1 'Barlow Condensed', sans-serif;
  letter-spacing: 0.04em;
}

.st-band-label b i {
  padding: 2px 5px;
  border: 1px solid currentColor;
  font: 600 10px/1 'IBM Plex Mono', monospace;
  font-style: normal;
}

.st-band-label span {
  color: #8d979c;
  font-size: 12px;
}

.st-band-label.is-build b { color: rgba(176, 152, 255, 0.95); }

.st-wires {
  position: absolute;
  inset: 0;
  overflow: visible;
  pointer-events: none;
}

.st-wire {
  fill: none;
  stroke: rgba(255, 255, 255, 0.22);
  stroke-width: 1.5;
  transition: stroke 200ms ease;
}

.st-wire.is-dashed { stroke-dasharray: 4 3; }
.st-wire.is-on-path { stroke: rgba(255, 122, 0, 0.55); stroke-width: 1.8; }
.st-wire.is-done { stroke: var(--st-accent); stroke-width: 2.6; }
.st-retro-loop { stroke-dasharray: 5 4; }
.st-retro-loop.is-active { stroke: var(--st-accent); stroke-width: 2.4; }

.st-arrow { fill: rgba(255, 255, 255, 0.4); }
.st-arrow.is-on { fill: var(--st-accent); }

.st-edge-label,
.st-loop-label {
  fill: #8d979c;
  font: 700 9.5px 'IBM Plex Mono', monospace;
  letter-spacing: 0.06em;
}

.st-loop-label { font-size: 9px; }

.st-edge-label.is-on-path,
.st-loop-label.is-active { fill: var(--st-accent); }

/* ---------- nodes ---------- */
.st-node {
  --node: var(--st-agent);
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 5px;
  overflow: hidden;
  padding: 7px 8px 9px 8px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-top: 3px solid var(--node);
  background: #181b1e;
  text-align: left;
  transition: opacity 200ms ease, box-shadow 200ms ease, border-color 200ms ease, background 200ms ease, transform 200ms ease;
}

.st-node.is-start { --node: var(--st-accent); }
.st-node.is-gate { --node: var(--st-human); }
.st-node.is-decision {
  --node: var(--st-decision);
  border-color: rgba(230, 173, 86, 0.55);
  border-top-color: var(--node);
  border-radius: 0 0 14px 14px;
  background: #221d14;
}

.st-node-top {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 12px;
}

.st-node-icon {
  display: flex;
  width: 13px;
  justify-content: center;
  color: var(--node);
  font-size: 13px;
}

.st-diamond {
  display: block;
  width: 8px;
  height: 8px;
  border: 1.6px solid var(--st-decision);
  transform: rotate(45deg);
}

.st-node-kind {
  color: color-mix(in srgb, var(--node) 80%, #ffffff);
  font: 600 8.5px/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.08em;
}

.st-node-lock {
  color: #b9c3c8;
  font-size: 11px;
}

.st-node-ctx {
  margin-left: auto;
  color: var(--st-good);
  font: 600 9px/1 'IBM Plex Mono', monospace;
}

.st-node-ctx.is-over { color: var(--st-bad); }

.st-node-label {
  color: #f4f6f7;
  font: 600 14px/1.1 'IBM Plex Mono', monospace;
  white-space: nowrap;
}

.st-node-label.is-long { font-size: 12.5px; }
.st-node-label.is-xlong { font-size: 11.2px; }
.st-node-label.is-sans {
  font: 700 15px/1.08 'IBM Plex Sans', sans-serif;
  white-space: normal;
}

.st-node-sub {
  display: -webkit-box;
  overflow: hidden;
  color: #96a0a5;
  font-size: 11px;
  line-height: 1.22;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.st-node.is-branch .st-node-sub { -webkit-line-clamp: 1; }
.st-node.is-branch .st-node-label.is-sans { font-size: 13.5px; white-space: nowrap; }

.st-node-exits {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: auto;
}

.st-node-exits span {
  padding: 2px 4px;
  border: 1px solid rgba(230, 173, 86, 0.3);
  color: #a99475;
  font: 700 9px/1 'IBM Plex Mono', monospace;
}

.st-node-exits span.is-chosen {
  border-color: var(--st-accent);
  color: var(--st-accent);
}

.st-node-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  background: var(--st-good);
  opacity: 0.75;
  transition: width 300ms ease;
}

.st-node-bar.is-over { background: var(--st-bad); }

.st-node:hover,
.st-node:focus-visible {
  outline: none;
  background: #23272b;
  transform: translateY(-2px);
}

.st-node.is-decision:hover { background: #2b2418; }
.st-node.is-off-path { opacity: 0.42; }
.st-node.is-visited { border-color: rgba(255, 122, 0, 0.45); border-top-color: var(--node); }
.st-node.is-current {
  z-index: 2;
  border-color: var(--st-accent);
  border-top-color: var(--st-accent);
  background: #2a1c10;
  box-shadow: 0 0 0 1px var(--st-accent), 0 0 24px rgba(255, 122, 0, 0.5);
  opacity: 1;
}
.st-node.is-inspected {
  z-index: 3;
  outline: 1px dashed #f5f7f8;
  outline-offset: 3px;
  opacity: 1;
}

/* ---------- underneath ---------- */
.st-underneath {
  position: absolute;
  left: 0;
  display: flex;
  height: 34px;
  align-items: stretch;
  gap: 10px;
}

.st-underneath-label {
  display: flex;
  width: 120px;
  align-items: center;
  color: var(--st-muted);
  font: 600 9.5px/1.1 'IBM Plex Mono', monospace;
  letter-spacing: 0.08em;
}

.st-under-node {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 10px;
  padding: 0 12px;
  border: 1px dashed rgba(95, 154, 211, 0.55);
  background: rgba(95, 154, 211, 0.06);
  color: #5f9ad3;
  text-align: left;
}

.st-under-node b {
  color: #9cc6ee;
  font: 600 13px/1 'IBM Plex Mono', monospace;
}

.st-under-node span {
  color: #8d979c;
  font-size: 12px;
}

.st-under-node:hover { background: rgba(95, 154, 211, 0.14); }
.st-under-node.is-inspected { outline: 1px dashed #f5f7f8; outline-offset: 3px; }

/* ---------- caption ---------- */
.st-caption {
  display: grid;
  min-height: 0;
  flex: 1;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 18px;
  width: calc(100% - 16px);
  padding: 8px 16px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: var(--st-panel);
}

.st-caption-main {
  display: flex;
  min-width: 0;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
}

.st-caption-top {
  display: flex;
  align-items: center;
  gap: 8px;
}

.st-step {
  color: var(--st-accent);
  font: 700 12px/1 'IBM Plex Mono', monospace;
}

.st-path-kind {
  padding: 3px 6px;
  border: 1px solid var(--st-line);
  color: var(--st-muted);
  font: 600 8.5px/1 'IBM Plex Mono', monospace;
}

.st-path-kind.is-custom { border-color: var(--st-accent); color: var(--st-accent); }

.st-reset {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 7px;
  border: 1px solid var(--st-line);
  background: transparent;
  color: #c4ccd0;
  font: 600 8.5px/1 'IBM Plex Mono', monospace;
}

.st-reset:disabled { opacity: 0.35; cursor: default; }

.st-caption-hint {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-left: auto;
  color: var(--st-muted);
  font: 500 10px/1 'IBM Plex Mono', monospace;
}

.st-caption-step {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 14px;
}

.st-caption-label {
  flex: none;
  color: var(--st-accent);
  font: 700 20px/1 'IBM Plex Mono', monospace;
}

.st-caption-label.is-decision { color: var(--st-decision); font-family: 'IBM Plex Sans', sans-serif; }
.st-caption-label.is-gate,
.st-caption-label.is-start { color: var(--st-human); font-family: 'IBM Plex Sans', sans-serif; }

.st-caption-text {
  min-width: 0;
  flex: 1;
  color: #e7ecee;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.2;
}

.st-caption-issues {
  display: flex;
  flex: none;
  gap: 6px;
}

.st-legend {
  display: flex;
  align-items: center;
  gap: 26px;
  color: #dfe5e8;
  font-size: 14px;
}

.st-legend > span {
  display: flex;
  align-items: center;
  gap: 9px;
}

.st-swatch {
  display: inline-flex;
  width: 30px;
  height: 22px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-top: 3px solid var(--st-agent);
  background: #181b1e;
  color: var(--st-agent);
  font-style: normal;
}

.st-swatch.is-decision { border-color: rgba(230, 173, 86, 0.6); border-top-color: var(--st-decision); border-radius: 0 0 8px 8px; background: #221d14; }
.st-swatch.is-gate { border-top-color: var(--st-human); color: var(--st-human); }

.st-fade-enter-active,
.st-fade-leave-active { transition: opacity 160ms ease, transform 160ms ease; }
.st-fade-enter-from { opacity: 0; transform: translateY(4px); }
.st-fade-leave-to { opacity: 0; }

/* context window bar */
.st-window {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
}

.st-window-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  color: var(--st-muted);
  font: 600 9.5px/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.06em;
}

.st-window-head small {
  margin-left: 6px;
  color: #aab3b7;
  font-size: 9.5px;
  letter-spacing: 0;
  text-transform: uppercase;
}

.st-window-head b {
  color: var(--st-good);
  font: 700 22px/1 'IBM Plex Mono', monospace;
}

.st-window.is-overflow .st-window-head b { color: var(--st-bad); }
.st-window.is-empty .st-window-head b { color: var(--st-muted); }

.st-window-bar {
  position: relative;
  display: flex;
  height: 26px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: #0f1112;
}

.st-window-smart,
.st-window-dumb {
  display: flex;
  align-items: center;
  justify-content: center;
}

.st-window-smart { background: rgba(88, 183, 122, 0.1); }
.st-window-dumb { flex: 1; background: rgba(214, 64, 50, 0.14); }

.st-window-smart span,
.st-window-dumb span {
  position: relative;
  z-index: 1;
  color: rgba(255, 255, 255, 0.5);
  font: 700 8.5px/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.14em;
}

.st-window-fill {
  position: absolute;
  top: 5px;
  bottom: 5px;
  left: 0;
  background: linear-gradient(90deg, #3f9b63, #7fd39a);
  opacity: 0.85;
  transition: width 420ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.st-window.is-overflow .st-window-fill {
  background: linear-gradient(90deg, #3f9b63 0 calc(62 / 91 * 100%), #e0675a calc(62 / 91 * 100%));
}

.st-window-mark {
  position: absolute;
  top: -5px;
  bottom: -5px;
  border-left: 1.5px dashed #f2d04c;
}

.st-window-mark span {
  position: absolute;
  top: -9px;
  left: 4px;
  color: #f2d04c;
  font: 600 9px/1 'IBM Plex Mono', monospace;
}

/* ---------- popup ---------- */
.st-backdrop {
  position: absolute;
  z-index: 20;
  inset: -6px -6px -6px -6px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(6, 8, 9, 0.72);
  backdrop-filter: blur(3px);
}

.st-popup {
  display: flex;
  width: 960px;
  max-height: 584px;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-top: 4px solid var(--st-agent);
  background: var(--st-panel);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.55);
}

.st-popup.is-decision { border-top-color: var(--st-decision); }
.st-popup.is-gate { border-top-color: var(--st-human); }
.st-popup.is-start { border-top-color: var(--st-accent); }
.st-popup.is-underneath { border-top-color: #5f9ad3; }

.st-pop-enter-active,
.st-pop-leave-active { transition: opacity 180ms ease; }
.st-pop-enter-active .st-popup,
.st-pop-leave-active .st-popup { transition: transform 180ms ease; }
.st-pop-enter-from,
.st-pop-leave-to { opacity: 0; }
.st-pop-enter-from .st-popup { transform: translateY(10px) scale(0.98); }

.st-popup-top {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px 0 22px;
}

.st-chip {
  --chip: #9aa4a9;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border: 1px solid color-mix(in srgb, var(--chip) 55%, transparent);
  color: var(--chip);
  font: 600 10px/1 'IBM Plex Sans', sans-serif;
}

.st-chip.is-phase-plan,
.st-chip.is-phase-evaluate { --chip: var(--st-human); }
.st-chip.is-phase-build { --chip: var(--st-agent); }
.st-chip.is-owner-human { --chip: var(--st-human); }
.st-chip.is-owner-agent { --chip: var(--st-agent); }
.st-chip.is-off { --chip: var(--st-decision); font-family: 'IBM Plex Mono', monospace; }
.st-context { --chip: var(--st-good); font-family: 'IBM Plex Mono', monospace; }
.st-context.is-over { --chip: var(--st-bad); }

.st-close {
  display: inline-flex;
  margin-left: auto;
  padding: 4px;
  border: 1px solid var(--st-line);
  background: transparent;
  color: #c4ccd0;
  font-size: 16px;
}

.st-close:hover { border-color: var(--st-accent); color: var(--st-accent); }

.st-popup-head {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 22px 14px;
  border-bottom: 1px solid var(--st-line);
}

.st-command {
  color: var(--st-accent);
  font: 700 26px/1 'IBM Plex Mono', monospace;
}

.st-title {
  margin: 0;
  color: #f7f8f8;
  font: 700 30px/1.02 'Barlow Condensed', sans-serif;
  text-transform: uppercase;
}

.st-popup-head.is-decision .st-title { color: var(--st-decision); }
.st-popup-head.is-gate .st-title { color: var(--st-human); }

.st-purpose {
  margin: 0;
  color: #c4ccd0;
  font-size: 14.5px;
  line-height: 1.38;
}

.st-popup-body {
  display: grid;
  min-height: 0;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 18px;
  padding: 14px 22px 18px;
}

.st-popup-main,
.st-popup-side {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 10px;
}

.st-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--st-muted);
  font: 600 9px/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.08em;
}

.st-card {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 9px 12px;
  border-left: 3px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.03);
}

.st-card.is-accent {
  border-left-color: var(--st-accent);
  background: rgba(255, 122, 0, 0.06);
}

.st-card p {
  margin: 0;
  color: #e4e9eb;
  font-size: 14px;
  line-height: 1.32;
}

.st-card.is-accent p { color: #f4f6f7; font-weight: 600; }
.st-card small { margin-left: 6px; color: var(--st-muted); font-size: 12px; }

.st-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.st-option {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 9px 12px;
  border: 1px solid rgba(230, 173, 86, 0.3);
  background: rgba(230, 173, 86, 0.04);
  text-align: left;
  transition: border-color 160ms ease, background 160ms ease, box-shadow 160ms ease;
}

.st-option:hover { border-color: rgba(230, 173, 86, 0.7); }
.st-option.is-chosen {
  border-color: var(--st-accent);
  background: rgba(255, 122, 0, 0.1);
  box-shadow: 0 0 0 1px var(--st-accent);
}

.st-option-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.st-option-head b {
  color: var(--st-decision);
  font: 700 18px/1 'Barlow Condensed', sans-serif;
}

.st-option-head em {
  margin-left: auto;
  color: var(--st-muted);
  font: 600 8.5px/1 'IBM Plex Mono', monospace;
  font-style: normal;
}

.st-option.is-chosen .st-option-head em { color: var(--st-accent); }

.st-option-row {
  display: flex;
  gap: 8px;
  color: #dfe5e8;
  font-size: 13px;
  line-height: 1.28;
}

.st-option-row i {
  flex: none;
  width: 56px;
  padding-top: 2px;
  color: var(--st-muted);
  font: 600 8.5px/1.2 'IBM Plex Mono', monospace;
  font-style: normal;
}

.st-option-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.st-option-warning {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--st-bad);
  font-size: 12px;
  font-weight: 600;
}

.st-cmd {
  display: inline-block;
  padding: 3px 6px;
  border: 1px solid rgba(255, 122, 0, 0.45);
  color: #ffb066;
  background: rgba(255, 122, 0, 0.08);
  font: 600 11px/1.1 'IBM Plex Mono', monospace;
}

.st-cmd.is-muted {
  border-color: var(--st-line);
  color: var(--st-muted);
  background: transparent;
}

.st-next {
  display: flex;
  align-items: center;
  gap: 8px;
}

.st-next-option {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  padding: 7px 10px;
  border: 1px solid var(--st-line);
  background: transparent;
  text-align: left;
}

.st-next-option b { color: #c4ccd0; font: 700 11px/1 'IBM Plex Mono', monospace; }
.st-next-option span { color: var(--st-muted); font-size: 11.5px; line-height: 1.2; }
.st-next-option.is-chosen { border-color: var(--st-accent); }
.st-next-option.is-chosen b { color: var(--st-accent); }

.st-route {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 6px;
  padding: 8px 12px;
  border: 1px dashed var(--st-accent);
  background: rgba(255, 122, 0, 0.06);
  color: var(--st-accent);
  font: 700 10px/1 'IBM Plex Mono', monospace;
}

.st-route small { color: #c99a6e; font-weight: 500; }

.st-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.st-strip span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #aab3b7;
  font-size: 12px;
}

.st-strip .is-validation { color: var(--st-shift); }

/* example */
.st-example {
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(255, 122, 0, 0.25);
  background: #0f1112;
}

.st-example-head {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 10px;
  border-bottom: 1px solid rgba(255, 122, 0, 0.2);
  font: 600 8.5px/1.2 'IBM Plex Mono', monospace;
  letter-spacing: 0.05em;
}

.st-example-head span { color: #c99a6e; }
.st-example-head b { color: var(--st-accent); }

.st-rows {
  display: flex;
  flex-direction: column;
}

.st-row {
  display: grid;
  grid-template-columns: 78px minmax(0, 1fr);
  gap: 10px;
  padding: 6px 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.st-row:last-child { border-bottom: 0; }

.st-row b {
  color: var(--st-muted);
  font: 600 9px/1.4 'IBM Plex Mono', monospace;
}

.st-row span {
  color: #dfe5e8;
  font-size: 12.5px;
  line-height: 1.3;
}

.st-row.is-accent span { color: #ffc28a; font-weight: 600; }
.st-row.is-ok span { color: var(--st-good); }
.st-row.is-bad span { color: var(--st-bad); }
.st-row.is-warn span { color: var(--st-decision); }

.st-qa {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 10px;
}

.st-qa-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 4px 0;
}

.st-qa-q { color: #dfe5e8; font-size: 12.5px; }

.st-qa-options {
  display: flex;
  align-items: center;
  gap: 5px;
}

.st-qa-options span {
  padding: 2px 6px;
  border: 1px solid var(--st-line);
  color: var(--st-muted);
  font: 600 10px/1.1 'IBM Plex Mono', monospace;
}

.st-qa-options span.is-answer {
  border-color: var(--st-accent);
  color: var(--st-accent);
  background: rgba(255, 122, 0, 0.08);
}

.st-qa-options em {
  margin-left: 4px;
  color: #c99a6e;
  font: 600 10px/1 'IBM Plex Mono', monospace;
  font-style: normal;
}

.st-example-footer {
  padding: 6px 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  color: #c99a6e;
  font: 600 9.5px/1.3 'IBM Plex Mono', monospace;
}

.st-slices {
  display: grid;
  grid-template-columns: 74px repeat(3, minmax(0, 1fr));
  gap: 3px;
  padding: 8px 10px;
}

.st-slices-corner,
.st-slices-layer {
  display: flex;
  align-items: center;
  color: var(--st-muted);
  font: 600 8.5px/1.1 'IBM Plex Mono', monospace;
}

.st-slices-ticket {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 3px 5px;
  border-top: 2px solid var(--st-slices);
  color: #dfe5e8;
  font-size: 10.5px;
  line-height: 1.15;
}

.st-slices-ticket b { color: var(--st-slices); font: 700 10px/1 'IBM Plex Mono', monospace; }

.st-slices-cell {
  padding: 3px 5px;
  background: rgba(242, 208, 76, 0.07);
  color: #c4ccd0;
  font-size: 10px;
  line-height: 1.15;
}

.st-slices-cell.is-hw { background: rgba(80, 194, 197, 0.12); color: #a9e3e4; }

.st-subagents {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  padding: 8px 10px;
}

.st-subagents span {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 8px;
  border-left: 2px solid var(--st-agent);
  background: rgba(156, 124, 255, 0.07);
}

.st-subagents b { color: #c9b8ff; font: 700 10px/1 'IBM Plex Mono', monospace; }
.st-subagents small { color: #aab3b7; font-size: 11px; }

.st-guardrails {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.st-guardrail {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 12.5px;
}

.st-guardrail b {
  flex: none;
  width: 92px;
  color: var(--st-human);
  font: 600 10px/1.2 'IBM Plex Mono', monospace;
}

.st-guardrail small { color: #c4ccd0; font-size: 12.5px; }

.st-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.st-solves {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--st-line);
}

.st-issue {
  --issue: var(--st-shift);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border: 1px solid color-mix(in srgb, var(--issue) 55%, transparent);
  color: var(--issue);
  font: 600 11px/1 'IBM Plex Sans', sans-serif;
  white-space: nowrap;
}

.st-issue.is-slices { --issue: var(--st-slices); }
.st-issue.is-smart { --issue: var(--st-smart); }

.st-fixes {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
}

.st-fix {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #dfe5e8;
  font-size: 12px;
  white-space: nowrap;
}

.st-problem {
  display: inline-flex;
  align-items: center;
  padding: 3px 5px;
  border: 1px solid rgba(224, 103, 90, 0.55);
  color: var(--st-bad);
  font: 700 10px/1 'IBM Plex Mono', monospace;
  font-style: normal;
}
</style>
