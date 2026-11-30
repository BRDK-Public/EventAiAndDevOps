<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import {
  type IssueId,
  type NavEdge,
  type NavNode,
  ROWS,
  SMART_ZONE_LIMIT,
  buildPath,
  contextAlongPath,
  costLadder,
  costStages,
  edges,
  exampleTitle,
  guardrails,
  issues,
  lateStages,
  nodeById,
  nodeProblems,
  nodes,
  overview,
  phases,
  pillarProblems,
  problemById,
  sliceLayers,
  sliceTickets,
  zoneBars,
} from './skillNavigator.data'

const INTRO_CLICKS = issues.length
const CLICK_KEY = 'skill-navigator'

const G = {
  pad: 8,
  rowH: 32,
  nodeH: 24,
  spineX: 40,
  spineW: 140,
  sideX: 204,
  sideW: 131,
  gutterX: 339,
  findingsX: 25,
  retroX: 11,
  width: 344,
}
const rowsHeight = G.pad * 2 + ROWS * G.rowH
const spineCx = G.spineX + G.spineW / 2
const sideCx = G.sideX + G.sideW / 2
const spineRight = G.spineX + G.spineW
const sideRight = G.sideX + G.sideW

const rowTop = (row: number) => G.pad + (row - 1) * G.rowH + (G.rowH - G.nodeH) / 2
const rowBottom = (row: number) => rowTop(row) + G.nodeH
const rowCenter = (row: number) => G.pad + (row - 0.5) * G.rowH
const rowGap = (row: number) => G.pad + row * G.rowH

const { $clicks, $clicksContext } = useSlideContext()

const choices = ref<Record<string, string>>({})
const manualId = ref<string | null>(null)
const lensOverride = ref<IssueId | null | undefined>(undefined)

const path = computed(() => buildPath(choices.value))
const readings = computed(() => contextAlongPath(path.value))
const totalClicks = computed(() => INTRO_CLICKS + path.value.length)
const clicks = computed(() => Math.max(0, $clicks.value ?? 0))
const step = computed(() => (clicks.value > INTRO_CLICKS ? Math.min(clicks.value - INTRO_CLICKS - 1, path.value.length - 1) : -1))
const introIssue = computed(() => (clicks.value >= 1 && clicks.value <= INTRO_CLICKS ? issues[clicks.value - 1].id : null))
const lens = computed<IssueId | null>(() => (lensOverride.value !== undefined ? lensOverride.value : introIssue.value))
const stepId = computed(() => (step.value >= 0 ? path.value[step.value] : null))
const selectedId = computed(() => manualId.value ?? stepId.value)
const selectedNode = computed(() => (selectedId.value ? nodeById[selectedId.value] : null))
const visited = computed(() => new Set(path.value.slice(0, step.value + 1)))
const onPath = computed(() => new Set(path.value))
const isCustomPath = computed(() => Object.keys(choices.value).length > 0)

const pathPairs = computed(() => path.value.slice(1).map((id, index) => `${path.value[index]}>${id}`))
const donePairs = computed(() => new Set(pathPairs.value.slice(0, Math.max(step.value, 0))))
const pathPairSet = computed(() => new Set(pathPairs.value))

const selectedReading = computed(() => {
  if (!selectedId.value) return null
  const index = step.value >= 0 && path.value[step.value] === selectedId.value
    ? step.value
    : path.value.indexOf(selectedId.value)
  return index >= 0 ? readings.value[index] : null
})

const inspectorView = computed<'node' | 'issue' | 'overview'>(() => {
  if (manualId.value) return 'node'
  if (lensOverride.value) return 'issue'
  if (stepId.value) return 'node'
  if (introIssue.value) return 'issue'
  return 'overview'
})
const activeIssue = computed(() => issues.find(issue => issue.id === lens.value) ?? null)
const inspectorKey = computed(() => `${inspectorView.value}:${inspectorView.value === 'node' ? selectedId.value : lens.value}`)

const parentDecision = computed(() => {
  const node = selectedNode.value
  if (!node || onPath.value.has(node.id)) return null
  return nodes.find(candidate => candidate.options?.some(option => option.to === node.id)) ?? null
})

const validationMarks = computed(() => nodes.filter(node => node.validation && node.row > 0))

const stepLabel = computed(() => {
  if (step.value < 0) return `INTRO ${String(Math.min(clicks.value, INTRO_CLICKS)).padStart(2, '0')}/${String(INTRO_CLICKS).padStart(2, '0')}`
  return `STEP ${String(step.value + 1).padStart(2, '0')}/${String(path.value.length).padStart(2, '0')}`
})

const instanceId = `sn-${Math.random().toString(36).slice(2, 8)}`

if ($clicksContext.isMounted) $clicksContext.maxMap.set(CLICK_KEY, totalClicks.value)
else ($clicksContext.register as (el: string, info: unknown) => void)(CLICK_KEY, { delta: 0, max: totalClicks.value })
watch(totalClicks, value => $clicksContext.maxMap.set(CLICK_KEY, value))

watch(clicks, () => {
  manualId.value = null
  lensOverride.value = undefined
})

// Keep the presenter and audience windows in sync when a branch is chosen with the mouse.
let channel: BroadcastChannel | null = null
let applyingRemote = false
onMounted(() => {
  if (typeof BroadcastChannel === 'undefined') return
  channel = new BroadcastChannel(CLICK_KEY)
  channel.onmessage = (event: MessageEvent) => {
    applyingRemote = true
    choices.value = event.data.choices ?? {}
    manualId.value = event.data.manualId ?? null
    lensOverride.value = event.data.lensOverride === 'auto' ? undefined : event.data.lensOverride
    queueMicrotask(() => { applyingRemote = false })
  }
})
onUnmounted(() => {
  channel?.close()
  if ($clicksContext.isMounted) $clicksContext.unregister(CLICK_KEY)
})
watch([choices, manualId, lensOverride], () => {
  if (applyingRemote || !channel) return
  channel.postMessage({
    choices: { ...choices.value },
    manualId: manualId.value,
    lensOverride: lensOverride.value === undefined ? 'auto' : lensOverride.value,
  })
}, { deep: true })

function release(event?: Event) {
  (event?.currentTarget as HTMLElement | null)?.blur()
}

function selectNode(id: string, event?: Event) {
  release(event)
  manualId.value = id === stepId.value ? null : id
}

function toggleLens(id: IssueId, event?: Event) {
  release(event)
  manualId.value = null
  lensOverride.value = lens.value === id ? null : id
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
  const node = selectedNode.value
  if (!parent || !node) return
  choose(parent.id, node.id, event)
}

function resetPath(event?: Event) {
  release(event)
  choices.value = {}
  manualId.value = null
}

function chosenOption(node: NavNode) {
  return choices.value[node.id] ?? node.defaultOption
}

function nodeStyle(node: NavNode) {
  const left = node.col === 0 ? G.spineX : G.sideX
  const width = node.col === 0 ? G.spineW : G.sideW
  return { left: `${left}px`, top: `${rowTop(node.row)}px`, width: `${width}px`, height: `${G.nodeH}px` }
}

function nodeClasses(node: NavNode) {
  return [
    `is-${node.kind}`,
    `is-${node.owner.toLowerCase()}`,
    {
      'is-side': node.col === 1,
      'is-current': node.id === stepId.value,
      'is-inspected': node.id === manualId.value,
      'is-visited': visited.value.has(node.id) && node.id !== stepId.value,
      'is-off-path': !onPath.value.has(node.id),
      'is-lensed': lens.value && node.issues.includes(lens.value),
      'is-unlensed': lens.value && !node.issues.includes(lens.value),
    },
  ]
}

function edgeGeometry(edge: NavEdge) {
  const a = nodeById[edge.from]
  const b = nodeById[edge.to]
  const key = `${edge.from}>${edge.to}`
  const joinSpine = spineCx + 5
  switch (key) {
    case 'prototype>bigger':
      return { d: `M${sideCx} ${rowBottom(a.row)} V${rowGap(a.row)} H${joinSpine}` }
    case 'implement-here>tdd':
      return { d: `M${sideRight} ${rowCenter(a.row)} H${G.gutterX} V${rowGap(b.row - 1)} H${joinSpine}` }
    case 'implement-clear>tdd':
      return { d: `M${sideCx} ${rowBottom(a.row)} V${rowGap(b.row - 1)} H${joinSpine}` }
    case 'tdd>diagnosing':
      return { d: `M${spineRight} ${rowCenter(a.row) - 5} H${G.sideX}` }
    case 'diagnosing>tdd':
      return { d: `M${G.sideX} ${rowCenter(a.row) + 5} H${spineRight}` }
    case 'inspect>merge':
      return { d: `M${sideCx} ${rowBottom(a.row)} V${rowCenter(b.row)} H${spineRight}` }
    case 'merge>tdd':
      return {
        d: `M${G.spineX} ${rowCenter(a.row)} H${G.findingsX} V${rowCenter(b.row)} H${G.spineX}`,
        label: { x: G.findingsX - 3, y: (rowCenter(a.row) + rowCenter(b.row)) / 2, vertical: true },
      }
  }
  if (a.row === b.row) {
    const y = rowCenter(a.row)
    return { d: `M${spineRight} ${y} H${G.sideX}`, label: { x: (spineRight + G.sideX) / 2, y: y - 4 } }
  }
  const x = a.col === 0 ? spineCx : sideCx
  return { d: `M${x} ${rowBottom(a.row)} V${rowTop(b.row)}`, label: { x: x - 7, y: rowGap(a.row) + 3, anchor: 'end' } }
}

const edgeRender = computed(() => {
  const list = edges.map((edge) => {
    const key = `${edge.from}>${edge.to}`
    return {
      ...edge,
      key,
      geometry: edgeGeometry(edge),
      onPath: pathPairSet.value.has(key),
      done: donePairs.value.has(key),
      showLabel: Boolean(edge.label) && nodeById[edge.from].kind === 'decision',
    }
  })
  return list.sort((left, right) => Number(left.onPath) - Number(right.onPath))
})

const retroLoop = `M${G.spineX} ${rowCenter(15)} H${G.retroX} V${rowCenter(1)} H${G.spineX}`
const retroLoopActive = computed(() => stepId.value === 'retro')

const gaugeValue = computed(() => {
  if (inspectorView.value === 'issue' && lens.value === 'smart') return 52
  return selectedReading.value?.value ?? null
})
const gaugeWindow = computed(() => {
  if (inspectorView.value === 'issue' && lens.value === 'smart') return 'plan window'
  return selectedReading.value?.window ?? '—'
})
const gaugeOverflow = computed(() => (gaugeValue.value ?? 0) > SMART_ZONE_LIMIT)

function issueLabel(id: IssueId) {
  return issues.find(issue => issue.id === id)?.label ?? id
}

function phaseOf(node: NavNode) {
  if (node.kind === 'underneath') return { label: 'UNDERNEATH', mode: 'ALWAYS' }
  return phases.find(phase => phase.id === node.phase)!
}

function kindLabel(node: NavNode) {
  return { start: 'START', skill: 'SKILL', decision: 'DECISION', gate: 'HUMAN GATE', underneath: 'ALWAYS-ON SKILL' }[node.kind]
}
</script>

<template>
  <section class="skill-nav" :class="lens ? `lens-${lens}` : 'lens-none'" aria-label="Skill navigator: idea to merged PR">
    <header class="sn-header">
      <div class="sn-lenses">
        <span class="sn-lenses-label">THREE PILLARS</span>
        <button
          v-for="issue in issues"
          :key="issue.id"
          type="button"
          class="sn-lens"
          :class="[`is-${issue.id}`, { 'is-active': lens === issue.id }]"
          :aria-pressed="lens === issue.id"
          @click.stop="toggleLens(issue.id, $event)"
        >
          <mdi-arrow-left-bold-outline v-if="issue.id === 'shift'" />
          <mdi-view-column-outline v-else-if="issue.id === 'slices'" />
          <mdi-brain v-else />
          <span><b>{{ issue.label }}</b><small>{{ issue.short }}</small></span>
        </button>
      </div>
      <div class="sn-progress">
        <span class="sn-step">{{ stepLabel }}</span>
        <span class="sn-path-kind" :class="{ 'is-custom': isCustomPath }">{{ isCustomPath ? 'YOUR PATH' : 'DEFAULT PATH' }}</span>
        <button type="button" class="sn-reset" :disabled="!isCustomPath" @click.stop="resetPath($event)">
          <mdi-restore /> RESET
        </button>
      </div>
    </header>

    <div class="sn-body">
      <div class="sn-map">
        <div class="sn-caption sn-caption-axis">COST OF CHANGE</div>
        <div class="sn-caption sn-caption-tree">SKILL MAP · CLICK ANY NODE</div>
        <div class="sn-caption sn-caption-gauge">CONTEXT</div>

        <div class="sn-axis" :class="{ 'is-focus': lens === 'shift' }">
          <svg :viewBox="`0 0 78 ${rowsHeight + 40}`" :height="rowsHeight + 40" width="78" aria-hidden="true">
            <defs>
              <linearGradient :id="`${instanceId}-cost`" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#58b77a" />
                <stop offset="0.55" stop-color="#e6ad56" />
                <stop offset="1" stop-color="#d64032" />
              </linearGradient>
            </defs>
            <polygon :points="`66,${G.pad} 70,${G.pad} 76,${rowsHeight + 33} 58,${rowsHeight + 33}`" :fill="`url(#${instanceId}-cost)`" opacity="0.85" />
            <g v-for="stage in costStages" :key="stage.label" class="sn-axis-stage">
              <line x1="18" :y1="rowGap(stage.from - 1) + 2" x2="18" :y2="rowGap(stage.to) - 2" />
              <text :transform="`translate(12 ${(rowGap(stage.from - 1) + rowGap(stage.to)) / 2}) rotate(-90)`" text-anchor="middle">{{ stage.label }}</text>
            </g>
            <g v-for="(label, index) in lateStages" :key="label" class="sn-axis-late" :class="{ 'is-ghost': label === 'COMMISSIONING' }">
              <text x="54" :y="rowsHeight + 6 + index * 8.5" text-anchor="end">{{ label }}</text>
            </g>
            <text class="sn-axis-cost" x="54" :y="rowsHeight + 6 + lateStages.length * 8.5" text-anchor="end">≈ 1 SITE VISIT</text>
            <g class="sn-axis-ghost">
              <circle cx="67" :cy="rowsHeight + 20" r="5.5" />
              <path :d="`M64 ${rowsHeight + 17} L70 ${rowsHeight + 23} M70 ${rowsHeight + 17} L64 ${rowsHeight + 23}`" />
            </g>
            <g
              v-for="node in validationMarks"
              :key="node.id"
              class="sn-axis-check"
              :class="{ 'is-on-path': onPath.has(node.id), 'is-visited': visited.has(node.id) }"
            >
              <circle cx="38" :cy="rowCenter(node.row) + (node.col === 1 ? 4 : -2)" r="5.5" />
              <path :d="`M35.5 ${rowCenter(node.row) + (node.col === 1 ? 4 : -2)} l2 2 l3.5 -4`" />
            </g>
          </svg>
          <div class="sn-axis-note top">≈ 1 question</div>
        </div>

        <div class="sn-tree" :style="{ height: `${rowsHeight}px` }">
          <div
            v-for="phase in phases"
            :key="phase.id"
            class="sn-band"
            :class="`is-${phase.id}`"
            :style="{ top: `${rowGap(phase.from - 1)}px`, height: `${(phase.to - phase.from + 1) * G.rowH}px` }"
          >
            <span>{{ phase.label }} · {{ phase.mode }}</span>
          </div>

          <svg class="sn-wires" :viewBox="`0 0 ${G.width} ${rowsHeight}`" :width="G.width" :height="rowsHeight" aria-hidden="true">
            <defs>
              <marker :id="`${instanceId}-arrow`" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0 0 L8 4 L0 8 z" class="sn-arrow" />
              </marker>
              <marker :id="`${instanceId}-arrow-on`" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0 0 L8 4 L0 8 z" class="sn-arrow is-on" />
              </marker>
            </defs>
            <path
              class="sn-wire sn-retro-loop"
              :class="{ 'is-active': retroLoopActive }"
              :d="retroLoop"
              :marker-end="`url(#${instanceId}-arrow${retroLoopActive ? '-on' : ''})`"
            />
            <text class="sn-loop-label" :class="{ 'is-active': retroLoopActive }" :transform="`translate(${G.retroX - 3} ${(rowCenter(1) + rowCenter(15)) / 2}) rotate(-90)`" text-anchor="middle">/RETRO → BETTER ENVIRONMENT FOR THE NEXT RUN</text>
            <path
              v-for="edge in edgeRender"
              :key="edge.key"
              class="sn-wire"
              :class="{ 'is-on-path': edge.onPath, 'is-done': edge.done, 'is-dashed': edge.dashed }"
              :d="edge.geometry.d"
              :marker-end="`url(#${instanceId}-arrow${edge.onPath ? '-on' : ''})`"
            />
            <template v-for="edge in edgeRender" :key="`${edge.key}-label`">
              <text
                v-if="(edge.showLabel || edge.key === 'merge>tdd') && edge.geometry.label"
                class="sn-edge-label"
                :class="{ 'is-on-path': edge.onPath }"
                :text-anchor="edge.geometry.label.vertical ? 'middle' : (edge.geometry.label.anchor ?? 'middle')"
                :transform="edge.geometry.label.vertical
                  ? `translate(${edge.geometry.label.x} ${edge.geometry.label.y}) rotate(-90)`
                  : `translate(${edge.geometry.label.x} ${edge.geometry.label.y})`"
              >{{ edge.label }}</text>
            </template>
          </svg>

          <button
            v-for="node in nodes.filter(candidate => candidate.row > 0)"
            :key="node.id"
            type="button"
            class="sn-node"
            :class="nodeClasses(node)"
            :style="nodeStyle(node)"
            :aria-label="`${node.label}: ${node.title}`"
            @click.stop="selectNode(node.id, $event)"
          >
            <span class="sn-node-icon" aria-hidden="true">
              <mdi-lightbulb-on-outline v-if="node.kind === 'start'" />
              <mdi-account-outline v-else-if="node.kind === 'gate' || (node.kind === 'decision' && node.id === 'merge')" />
              <i v-else-if="node.kind === 'decision'" class="sn-diamond"></i>
              <mdi-robot-outline v-else />
            </span>
            <span class="sn-node-text">
              <b>{{ node.label }}</b>
              <small v-if="node.sub">{{ node.sub }}</small>
            </span>
            <mdi-shield-lock-outline v-if="node.gate" class="sn-node-gate" aria-hidden="true" />
          </button>

          <div class="sn-underneath" :style="{ top: `${rowsHeight + 4}px` }">
            <span>ALWAYS UNDERNEATH</span>
            <button
              v-for="id in ['domain-modeling', 'codebase-design']"
              :key="id"
              type="button"
              class="sn-node is-underneath"
              :class="nodeClasses(nodeById[id])"
              @click.stop="selectNode(id, $event)"
            >
              <span class="sn-node-text"><b>{{ nodeById[id].label }}</b></span>
            </button>
          </div>
        </div>

        <div class="sn-gauge" :class="{ 'is-focus': lens === 'smart', 'is-overflow': gaugeOverflow, 'is-empty': gaugeValue === null }">
          <div class="sn-gauge-bar" :style="{ height: `${rowsHeight - 2 * G.pad}px`, marginTop: `${G.pad}px` }">
            <div class="sn-gauge-dumb" :style="{ height: `${100 - SMART_ZONE_LIMIT}%` }"><span>DUMB</span></div>
            <div class="sn-gauge-smart" :style="{ height: `${SMART_ZONE_LIMIT}%` }"><span>SMART</span></div>
            <div class="sn-gauge-fill" :style="{ height: `${gaugeValue ?? 0}%` }"></div>
            <div class="sn-gauge-mark" :style="{ bottom: `${SMART_ZONE_LIMIT}%` }"><span>125K</span></div>
          </div>
          <div class="sn-gauge-readout">
            <b>{{ gaugeValue === null ? '—' : `${gaugeValue}%` }}</b>
            <small>{{ gaugeWindow }}</small>
          </div>
        </div>
      </div>

      <aside class="sn-inspector" :class="`view-${inspectorView}`">
        <Transition name="sn-fade" mode="out-in">
          <div :key="inspectorKey" class="sn-inspector-inner">
            <!-- OVERVIEW -->
            <template v-if="inspectorView === 'overview'">
              <div class="sn-meta"><span class="sn-chip is-accent">HOW TO READ THE MAP</span></div>
              <h2 class="sn-title">{{ overview.headline }}</h2>
              <p class="sn-purpose">{{ overview.body }}</p>
              <div class="sn-legend">
                <div v-for="item in overview.legend" :key="item.kind" class="sn-legend-item">
                  <span class="sn-legend-swatch" :class="`is-${item.kind}`"><i v-if="item.kind === 'decision'" class="sn-diamond"></i><mdi-account-outline v-else-if="item.kind === 'gate'" /><mdi-robot-outline v-else /></span>
                  <span>{{ item.label }}</span>
                </div>
              </div>
              <div class="sn-overview-bands">
                <div v-for="phase in phases" :key="phase.id" :class="`is-${phase.id}`">
                  <b>{{ phase.label }}</b><span>{{ phase.mode === 'HITL' ? 'Human in the loop' : 'Agent works alone (AFK)' }}</span>
                </div>
              </div>
              <div class="sn-overview-issues">
                <span class="sn-section-label">THE STRATEGY STANDS ON THREE PILLARS</span>
                <div v-for="issue in issues" :key="issue.id" class="sn-overview-issue" :class="`is-${issue.id}`">
                  <mdi-arrow-left-bold-outline v-if="issue.id === 'shift'" />
                  <mdi-view-column-outline v-else-if="issue.id === 'slices'" />
                  <mdi-brain v-else />
                  <b>{{ issue.label }}</b><span>{{ issue.short }}</span>
                </div>
              </div>
              <div class="sn-overview-axes">
                <span><mdi-arrow-left /> COST OF CHANGE: where we validate</span>
                <span>CONTEXT GAUGE: how full the window is <mdi-arrow-right /></span>
              </div>
            </template>

            <!-- ISSUE CARD -->
            <template v-else-if="inspectorView === 'issue' && activeIssue">
              <div class="sn-meta">
                <span class="sn-chip sn-issue-chip" :class="`is-${activeIssue.id}`">
                  <mdi-arrow-left-bold-outline v-if="activeIssue.id === 'shift'" />
                  <mdi-view-column-outline v-else-if="activeIssue.id === 'slices'" />
                  <mdi-brain v-else />
                  PILLAR {{ issues.indexOf(activeIssue) + 1 }} · {{ activeIssue.label.toUpperCase() }}
                </span>
                <span class="sn-chip sn-problem-chip">FIXES {{ pillarProblems[activeIssue.id].join(' · ') }}</span>
              </div>
              <h2 class="sn-title">{{ activeIssue.headline }}</h2>
              <p class="sn-purpose">{{ activeIssue.body }}</p>
              <ul class="sn-points">
                <li v-for="point in activeIssue.points" :key="point">{{ point }}</li>
              </ul>
              <div class="sn-example" :class="`is-${activeIssue.id}`">
                <div class="sn-example-head"><span>{{ activeIssue.id === 'shift' ? 'COST TO FIX A MISUNDERSTANDING' : activeIssue.id === 'slices' ? `${exampleTitle} · VERTICAL VS HORIZONTAL` : 'CONTEXT PER WINDOW' }}</span></div>
                <div v-if="activeIssue.id === 'shift'" class="sn-cost-ladder">
                  <div v-for="(stage, index) in costLadder" :key="stage.label" class="sn-cost-step" :class="{ 'is-now': index < 4, 'is-before': stage.label === 'COMMISSIONING' }">
                    <i :style="{ height: `${stage.cost * 2.4}px` }"></i>
                    <b>{{ stage.label }}</b>
                    <small v-if="index === 0">1 question</small>
                    <small v-else-if="stage.label === 'COMMISSIONING'">1 site visit</small>
                  </div>
                  <div class="sn-cost-legend">
                    <span class="is-now"><mdi-check-circle-outline /> we validate here now</span>
                    <span class="is-before"><mdi-close-circle-outline /> where we used to find it</span>
                  </div>
                </div>
                <div v-else-if="activeIssue.id === 'slices'" class="sn-slices">
                  <div class="sn-slices-grid">
                    <span class="sn-slices-corner">LAYER</span>
                    <span v-for="ticket in sliceTickets" :key="ticket.id" class="sn-slices-ticket"><b>{{ ticket.id }}</b>{{ ticket.title }}</span>
                    <template v-for="layer in sliceLayers" :key="layer.id">
                      <span class="sn-slices-layer"><b>{{ layer.label }}</b><small>{{ layer.detail }}</small></span>
                      <span v-for="ticket in sliceTickets" :key="`${ticket.id}-${layer.id}`" class="sn-slices-cell" :class="{ 'is-hw': layer.id === 'hw' }">{{ ticket.cells[layer.id] }}</span>
                    </template>
                  </div>
                  <div class="sn-slices-anti"><b>HORIZONTAL</b> all PLC → then HMI → hardware at FAT → nothing runs until the end</div>
                </div>
                <div v-else class="sn-zones">
                  <div v-for="bar in zoneBars" :key="bar.label" class="sn-zone-row" :class="{ 'is-over': bar.value > SMART_ZONE_LIMIT }">
                    <b>{{ bar.label }}</b>
                    <span class="sn-zone-track"><i :style="{ width: `${bar.value}%` }"></i><em :style="{ left: `${SMART_ZONE_LIMIT}%` }"></em></span>
                    <small>{{ bar.value }}% · {{ bar.note }}</small>
                  </div>
                </div>
              </div>
            </template>

            <!-- NODE -->
            <template v-else-if="selectedNode">
              <div class="sn-meta">
                <span class="sn-chip" :class="`is-phase-${selectedNode.phase}`">{{ phaseOf(selectedNode).label }} · {{ selectedNode.mode }}</span>
                <span class="sn-chip" :class="`is-owner-${selectedNode.owner.toLowerCase()}`">
                  <mdi-account-outline v-if="selectedNode.owner === 'HUMAN'" /><mdi-robot-outline v-else />{{ selectedNode.owner }}
                </span>
                <span class="sn-chip is-kind">{{ kindLabel(selectedNode) }}</span>
                <span v-for="issue in selectedNode.issues" :key="issue" class="sn-chip sn-issue-chip" :class="`is-${issue}`">
                  <mdi-arrow-left-bold-outline v-if="issue === 'shift'" />
                  <mdi-view-column-outline v-else-if="issue === 'slices'" />
                  <mdi-brain v-else />{{ issueLabel(issue) }}
                </span>
                <span
                  v-if="nodeProblems[selectedNode.id]?.length"
                  class="sn-chip sn-problem-chip"
                  :title="nodeProblems[selectedNode.id].map(id => `${id} ${problemById[id].title}`).join('\n')"
                >FIXES {{ nodeProblems[selectedNode.id].join(' · ') }}</span>
                <span v-if="selectedReading" class="sn-context" :class="{ 'is-over': (selectedReading.value ?? 0) > SMART_ZONE_LIMIT }">
                  <template v-if="selectedReading.value === null">NO AGENT WINDOW</template>
                  <template v-else>CONTEXT {{ selectedReading.value }}% · {{ selectedReading.window }}</template>
                </span>
              </div>

              <div class="sn-headline" :class="`is-${selectedNode.kind}`">
                <span v-if="selectedNode.kind === 'skill' || selectedNode.kind === 'underneath'" class="sn-command">{{ selectedNode.label }}</span>
                <h2 class="sn-title">{{ selectedNode.kind === 'decision' ? selectedNode.question : selectedNode.title }}</h2>
              </div>
              <p class="sn-purpose">{{ selectedNode.purpose }}</p>

              <!-- decision: option cards -->
              <div v-if="selectedNode.kind === 'decision'" class="sn-options">
                <button
                  v-for="option in selectedNode.options"
                  :key="option.to"
                  type="button"
                  class="sn-option"
                  :class="{ 'is-chosen': chosenOption(selectedNode) === option.to }"
                  @click.stop="choose(selectedNode.id, option.to, $event)"
                >
                  <span class="sn-option-head">
                    <b>{{ option.label }}</b>
                    <em v-if="chosenOption(selectedNode) === option.to">ON YOUR PATH</em>
                    <em v-else class="is-take">TAKE THIS PATH</em>
                    <small v-if="selectedNode.defaultOption === option.to">DEFAULT</small>
                  </span>
                  <span class="sn-option-row"><i>WHEN</i>{{ option.when }}</span>
                  <span class="sn-option-row"><i>YOU GET</i>{{ option.gives }}</span>
                  <span class="sn-option-skills">
                    <span v-for="skill in option.invokes" :key="skill" class="sn-cmd">{{ skill }}</span>
                    <span v-if="!option.invokes.length" class="sn-cmd is-muted">→ {{ nodeById[option.to].label }}</span>
                  </span>
                  <span v-if="option.warning" class="sn-option-warning"><mdi-alert-circle-outline />{{ option.warning }}</span>
                </button>
              </div>

              <!-- skill / gate cards -->
              <div v-else class="sn-cards">
                <template v-if="selectedNode.kind === 'gate'">
                  <div class="sn-card"><span class="sn-section-label"><mdi-check-circle-outline />WHAT YOU CHECK</span><p>{{ selectedNode.check }}</p></div>
                  <div class="sn-card"><span class="sn-section-label"><mdi-gift-outline />EVIDENCE YOU GET</span><p>{{ selectedNode.evidence }}</p></div>
                  <div class="sn-card"><span class="sn-section-label"><mdi-close-circle-outline />ON REJECT</span><p>{{ selectedNode.onReject }}</p></div>
                </template>
                <template v-else>
                  <div class="sn-card"><span class="sn-section-label"><mdi-gift-outline />WHAT IT GIVES YOU</span><p>{{ selectedNode.gives }}</p></div>
                  <div class="sn-card"><span class="sn-section-label"><mdi-alert-circle-outline />PROBLEM IT FIXES</span><p>{{ selectedNode.fixes }}</p></div>
                  <div v-if="selectedNode.principle" class="sn-card"><span class="sn-section-label"><mdi-book-open-variant />PRINCIPLE</span><p>{{ selectedNode.principle.name }}<small>{{ selectedNode.principle.source }}</small></p></div>
                </template>
                <div class="sn-card sn-card-guardrails" :class="{ 'is-empty': !selectedNode.guardrails?.length }">
                  <span class="sn-section-label"><mdi-shield-check-outline />YOUR GUARDRAILS HERE</span>
                  <div v-if="selectedNode.guardrails?.length" class="sn-guardrails">
                    <span v-for="rail in selectedNode.guardrails" :key="rail.id" class="sn-guardrail" :class="`is-${rail.id}`">
                      <mdi-file-tree-outline v-if="rail.id === 'architecture'" />
                      <mdi-text-box-outline v-else-if="rail.id === 'naming'" />
                      <mdi-test-tube v-else-if="rail.id === 'tdd'" />
                      <mdi-monitor-dashboard v-else-if="rail.id === 'hmi'" />
                      <mdi-shield-check-outline v-else />
                      <b>{{ guardrails[rail.id].label }}</b><small>{{ rail.note }}</small>
                    </span>
                  </div>
                  <p v-else class="sn-muted">Generic process skill: no project guardrail applies here.</p>
                </div>
              </div>

              <div v-if="selectedNode.tools?.length || selectedNode.gate || selectedNode.validation || (selectedNode.kind === 'decision' && selectedNode.gate)" class="sn-strip">
                <span v-if="selectedNode.validation" class="sn-strip-item is-validation"><mdi-check-circle-outline />{{ selectedNode.validation }}</span>
                <span v-if="selectedNode.gate" class="sn-strip-item is-gate"><mdi-shield-lock-outline />{{ selectedNode.gate }}</span>
                <span v-if="selectedNode.tools?.length" class="sn-strip-item is-tools"><mdi-tools />TECHNICAL SKILLS<span v-for="tool in selectedNode.tools" :key="tool" class="sn-cmd">{{ tool }}</span></span>
              </div>

              <div v-if="selectedNode.options?.length && selectedNode.kind !== 'decision'" class="sn-next">
                <span class="sn-section-label">NEXT</span>
                <button
                  v-for="option in selectedNode.options"
                  :key="option.to"
                  type="button"
                  class="sn-next-option"
                  :class="{ 'is-chosen': chosenOption(selectedNode) === option.to }"
                  @click.stop="choose(selectedNode.id, option.to, $event)"
                >
                  <b>{{ option.label }}</b><span>{{ option.when }}</span><i>→ {{ nodeById[option.to].label }}</i>
                </button>
              </div>

              <button v-if="parentDecision" type="button" class="sn-route" @click.stop="routeThrough($event)">
                <mdi-map-marker-path /> ROUTE THE PATH THROUGH HERE <small>sets "{{ parentDecision.label }}"</small>
              </button>

              <div v-if="selectedNode.example" class="sn-example">
                <div class="sn-example-head"><span>{{ exampleTitle }}</span><b>{{ selectedNode.example.title }}</b></div>
                <div v-if="selectedNode.example.kind === 'rows'" class="sn-rows">
                  <div v-for="row in selectedNode.example.rows" :key="row.k" class="sn-row" :class="row.tone ? `is-${row.tone}` : ''">
                    <b>{{ row.k }}</b><span>{{ row.v }}</span>
                  </div>
                </div>
                <div v-else-if="selectedNode.example.kind === 'qa'" class="sn-qa">
                  <div v-for="item in selectedNode.example.questions" :key="item.q" class="sn-qa-item">
                    <span class="sn-qa-q">{{ item.q }}</span>
                    <span class="sn-qa-options">
                      <span v-for="option in item.options" :key="option" :class="{ 'is-answer': option === item.answer }">{{ option }}</span>
                      <em v-if="item.note">{{ item.note }}</em>
                    </span>
                  </div>
                  <div v-if="selectedNode.example.footer" class="sn-example-footer">{{ selectedNode.example.footer }}</div>
                </div>
                <div v-else-if="selectedNode.example.kind === 'slices'" class="sn-slices">
                  <div class="sn-slices-grid">
                    <span class="sn-slices-corner">LAYER</span>
                    <span v-for="ticket in sliceTickets" :key="ticket.id" class="sn-slices-ticket"><b>{{ ticket.id }}</b>{{ ticket.title }}</span>
                    <template v-for="layer in sliceLayers" :key="layer.id">
                      <span class="sn-slices-layer"><b>{{ layer.label }}</b><small>{{ layer.detail }}</small></span>
                      <span v-for="ticket in sliceTickets" :key="`${ticket.id}-${layer.id}`" class="sn-slices-cell" :class="{ 'is-hw': layer.id === 'hw' }">{{ ticket.cells[layer.id] }}</span>
                    </template>
                  </div>
                  <div class="sn-slices-anti"><b>HORIZONTAL</b> all PLC → then HMI → hardware at FAT → nothing runs until the end</div>
                </div>
                <div v-else-if="selectedNode.example.kind === 'subagents'" class="sn-subagents">
                  <div class="sn-subagents-lead"><mdi-robot-outline /><b>ORCHESTRATOR</b><small>one implementer per ready ticket, own worktree</small></div>
                  <div class="sn-subagents-list">
                    <span v-for="agent in selectedNode.example.agents" :key="agent.name"><b>{{ agent.name }}</b><small>{{ agent.task }}</small></span>
                  </div>
                  <div v-if="selectedNode.example.footer" class="sn-example-footer">{{ selectedNode.example.footer }}</div>
                </div>
              </div>
            </template>
          </div>
        </Transition>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.skill-nav {
  --sn-bg: #0b0d0e;
  --sn-panel: #121517;
  --sn-line: rgba(255, 255, 255, 0.13);
  --sn-muted: #7e888e;
  --sn-text: #e7ecee;
  --sn-human: #84cf8a;
  --sn-agent: #9c7cff;
  --sn-decision: #e6ad56;
  --sn-accent: #ff7a00;
  --sn-shift: #50c2c5;
  --sn-slices: #f2d04c;
  --sn-smart: #ff6fb5;
  --sn-smart-zone: #58b77a;
  --sn-dumb-zone: #d64032;
  position: relative;
  display: flex;
  width: 100%;
  height: 600px;
  margin-top: 10px;
  flex-direction: column;
  gap: 8px;
  color: var(--sn-text);
  font-family: 'IBM Plex Sans', sans-serif;
}

button {
  font: inherit;
  color: inherit;
  cursor: pointer;
}

/* ---------- header ---------- */
.sn-header {
  display: flex;
  height: 38px;
  align-items: stretch;
  justify-content: space-between;
  gap: 12px;
}

.sn-lenses {
  display: flex;
  align-items: stretch;
  gap: 8px;
}

.sn-lenses-label,
.sn-caption,
.sn-section-label,
.sn-chip,
.sn-step,
.sn-path-kind,
.sn-reset {
  font-family: 'IBM Plex Mono', monospace;
  letter-spacing: 0.04em;
}

.sn-lenses-label {
  align-self: center;
  color: var(--sn-muted);
  font-size: 9px;
  font-weight: 600;
}

.sn-lens {
  --lens: var(--sn-shift);
  display: flex;
  min-width: 196px;
  align-items: center;
  gap: 9px;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-left: 3px solid var(--lens);
  background: rgba(255, 255, 255, 0.035);
  text-align: left;
  transition: background 160ms ease, border-color 160ms ease;
}

.sn-lens.is-slices { --lens: var(--sn-slices); }
.sn-lens.is-smart { --lens: var(--sn-smart); }

.sn-lens svg {
  flex: none;
  color: var(--lens);
  font-size: 18px;
}

.sn-lens span {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sn-lens b {
  font: 700 13px/1 'IBM Plex Sans', sans-serif;
}

.sn-lens small {
  color: var(--sn-muted);
  font: 500 9px/1 'IBM Plex Mono', monospace;
}

.sn-lens:hover,
.sn-lens:focus-visible {
  outline: none;
  background: rgba(255, 255, 255, 0.07);
}

.sn-lens.is-active {
  border-color: var(--lens);
  background: color-mix(in srgb, var(--lens) 16%, transparent);
  box-shadow: 0 0 0 1px var(--lens), 0 0 18px color-mix(in srgb, var(--lens) 30%, transparent);
}

.sn-lens.is-active small {
  color: #e9eef0;
}

.sn-progress {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sn-step {
  color: var(--sn-accent);
  font-size: 12px;
  font-weight: 700;
}

.sn-path-kind {
  padding: 4px 7px;
  border: 1px solid var(--sn-line);
  color: var(--sn-muted);
  font-size: 9px;
}

.sn-path-kind.is-custom {
  border-color: var(--sn-accent);
  color: var(--sn-accent);
}

.sn-reset {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border: 1px solid var(--sn-line);
  background: transparent;
  font-size: 9px;
}

.sn-reset:disabled {
  opacity: 0.35;
  cursor: default;
}

/* ---------- map ---------- */
.sn-body {
  display: grid;
  min-height: 0;
  flex: 1;
  grid-template-columns: 488px 1fr;
  grid-template-rows: minmax(0, 1fr);
  gap: 14px;
}

.sn-map {
  position: relative;
  display: grid;
  grid-template-columns: 78px 344px 44px;
  grid-template-rows: 18px minmax(0, 1fr);
  column-gap: 11px;
  padding: 0;
}

.sn-caption {
  align-self: center;
  color: var(--sn-muted);
  font-size: 8px;
  font-weight: 600;
  white-space: nowrap;
}

.sn-caption-gauge {
  justify-self: center;
}

.sn-axis {
  position: relative;
  transition: opacity 200ms ease;
}

.sn-axis svg {
  display: block;
  overflow: visible;
}

.sn-axis-stage line {
  stroke: rgba(255, 255, 255, 0.22);
  stroke-width: 1;
}

.sn-axis-stage text,
.sn-axis-late text {
  fill: #9aa4a9;
  font: 600 7.5px 'IBM Plex Mono', monospace;
  letter-spacing: 0.05em;
}

.sn-axis-late.is-ghost text {
  fill: #e0675a;
}

.sn-axis-ghost circle {
  fill: rgba(214, 64, 50, 0.2);
  stroke: #e0675a;
  stroke-dasharray: 2 2;
}

.sn-axis-ghost path {
  stroke: #e0675a;
  stroke-width: 1.4;
}

.sn-axis-check circle {
  fill: rgba(80, 194, 197, 0.08);
  stroke: rgba(80, 194, 197, 0.45);
}

.sn-axis-check path {
  fill: none;
  stroke: rgba(80, 194, 197, 0.6);
  stroke-width: 1.4;
}

.sn-axis-check.is-on-path circle { stroke: var(--sn-shift); }
.sn-axis-check.is-on-path path { stroke: var(--sn-shift); }
.sn-axis-check.is-visited circle { fill: rgba(80, 194, 197, 0.35); }

.sn-axis-note {
  position: absolute;
  left: 24px;
  color: var(--sn-muted);
  font: 500 7.5px/1 'IBM Plex Mono', monospace;
  white-space: nowrap;
}

.sn-axis-note.top { top: -1px; color: #7fcf98; }
.sn-axis-cost {
  fill: #e0675a;
  font: 600 7.5px 'IBM Plex Mono', monospace;
}

.sn-tree {
  position: relative;
}

.sn-band {
  position: absolute;
  left: 0;
  width: 344px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.sn-band.is-plan,
.sn-band.is-evaluate { background: rgba(132, 207, 138, 0.045); }
.sn-band.is-build { background: rgba(156, 124, 255, 0.06); }

.sn-band span {
  position: absolute;
  top: 50%;
  right: -2px;
  color: rgba(132, 207, 138, 0.7);
  font: 600 7.5px/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.08em;
  transform: translate(50%, -50%) rotate(90deg);
  transform-origin: center;
  white-space: nowrap;
}

.sn-band.is-build span { color: rgba(176, 152, 255, 0.85); }

.sn-wires {
  position: absolute;
  inset: 0;
  overflow: visible;
  pointer-events: none;
}

.sn-wire {
  fill: none;
  stroke: rgba(255, 255, 255, 0.2);
  stroke-width: 1.3;
  transition: stroke 200ms ease;
}

.sn-wire.is-dashed { stroke-dasharray: 3 3; }
.sn-wire.is-on-path { stroke: rgba(255, 122, 0, 0.55); stroke-width: 1.6; }
.sn-wire.is-done { stroke: var(--sn-accent); stroke-width: 2; }
.sn-retro-loop { stroke-dasharray: 4 3; }
.sn-retro-loop.is-active { stroke: var(--sn-accent); stroke-width: 2; }

.sn-arrow { fill: rgba(255, 255, 255, 0.35); }
.sn-arrow.is-on { fill: var(--sn-accent); }

.sn-edge-label,
.sn-loop-label {
  fill: #8d979c;
  font: 700 7px 'IBM Plex Mono', monospace;
  letter-spacing: 0.06em;
}

.sn-edge-label.is-on-path,
.sn-loop-label.is-active { fill: var(--sn-accent); }

.sn-node {
  --node: var(--sn-agent);
  position: absolute;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 7px 0 5px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-left: 3px solid var(--node);
  background: #181b1e;
  text-align: left;
  transition: opacity 200ms ease, box-shadow 200ms ease, border-color 200ms ease, background 200ms ease;
}

.sn-node.is-start { --node: var(--sn-accent); }
.sn-node.is-gate { --node: var(--sn-human); }
.sn-node.is-decision {
  --node: var(--sn-decision);
  border-left-width: 1px;
  border-color: rgba(230, 173, 86, 0.55);
  border-radius: 12px;
  background: #221d14;
}
.sn-node.is-decision.is-human { border-style: solid; }

.sn-node-icon {
  display: flex;
  flex: none;
  width: 13px;
  justify-content: center;
  color: var(--node);
  font-size: 12px;
}

.sn-diamond {
  display: block;
  width: 8px;
  height: 8px;
  border: 1.5px solid var(--sn-decision);
  transform: rotate(45deg);
}

.sn-node-text {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 1px;
}

.sn-node-text b {
  overflow: hidden;
  font: 600 10.5px/1.05 'IBM Plex Mono', monospace;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sn-node.is-decision .sn-node-text b,
.sn-node.is-gate .sn-node-text b {
  font-family: 'IBM Plex Sans', sans-serif;
  font-size: 11px;
}

.sn-node.is-side .sn-node-text b { font-size: 10px; }

.sn-node-text small {
  overflow: hidden;
  color: var(--sn-muted);
  font: 500 7.5px/1 'IBM Plex Mono', monospace;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sn-node-gate {
  margin-left: auto;
  flex: none;
  color: #b9c3c8;
  font-size: 11px;
}

.sn-node:hover,
.sn-node:focus-visible {
  outline: none;
  background: #23272b;
}

.sn-node.is-off-path { opacity: 0.45; }
.sn-node.is-visited { border-color: rgba(255, 122, 0, 0.45); border-left-color: var(--node); }
.sn-node.is-current {
  z-index: 2;
  border-color: var(--sn-accent);
  background: #2a1c10;
  box-shadow: 0 0 0 1px var(--sn-accent), 0 0 18px rgba(255, 122, 0, 0.45);
  opacity: 1;
}
.sn-node.is-inspected {
  z-index: 3;
  outline: 1px dashed #f5f7f8;
  outline-offset: 2px;
  opacity: 1;
}

.skill-nav.lens-shift { --lens: var(--sn-shift); }
.skill-nav.lens-slices { --lens: var(--sn-slices); }
.skill-nav.lens-smart { --lens: var(--sn-smart); }
.sn-node.is-unlensed { opacity: 0.16; }
.sn-node.is-lensed {
  opacity: 1;
  box-shadow: 0 0 0 1px var(--lens), 0 0 14px color-mix(in srgb, var(--lens) 40%, transparent);
}

.skill-nav.lens-slices .sn-axis,
.skill-nav.lens-smart .sn-axis { opacity: 0.35; }
.skill-nav.lens-shift .sn-gauge,
.skill-nav.lens-slices .sn-gauge { opacity: 0.35; }
.sn-axis.is-focus .sn-axis-check circle { stroke: var(--sn-shift); fill: rgba(80, 194, 197, 0.35); }
.sn-axis.is-focus .sn-axis-check path { stroke: #e9fbfb; }

.sn-underneath {
  position: absolute;
  left: 0;
  display: flex;
  width: 344px;
  height: 30px;
  align-items: center;
  gap: 6px;
  padding: 0 0 0 6px;
  border-top: 1px dashed rgba(255, 255, 255, 0.18);
}

.sn-underneath > span {
  color: var(--sn-muted);
  font: 600 7.5px/1.1 'IBM Plex Mono', monospace;
  width: 70px;
}

.sn-underneath .sn-node {
  position: relative;
  height: 22px;
  flex: 1;
  --node: #5f9ad3;
}

/* ---------- gauge ---------- */
.sn-gauge {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: opacity 200ms ease;
}

.sn-gauge-bar {
  position: relative;
  display: flex;
  width: 22px;
  flex-direction: column;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: #0f1112;
}

.sn-gauge-dumb,
.sn-gauge-smart {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sn-gauge-dumb { background: rgba(214, 64, 50, 0.13); }
.sn-gauge-smart { background: rgba(88, 183, 122, 0.1); }

.sn-gauge-dumb span,
.sn-gauge-smart span {
  color: rgba(255, 255, 255, 0.42);
  font: 700 7px/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.12em;
  transform: rotate(-90deg);
  white-space: nowrap;
}

.sn-gauge-fill {
  position: absolute;
  right: 3px;
  bottom: 0;
  left: 3px;
  background: linear-gradient(0deg, #3f9b63, #7fd39a);
  transition: height 420ms cubic-bezier(0.2, 0.8, 0.2, 1), background 200ms ease;
}

.sn-gauge.is-overflow .sn-gauge-fill { background: linear-gradient(0deg, #3f9b63 0 calc(62 / 91 * 100%), #e0675a calc(62 / 91 * 100%)); }

.sn-gauge-mark {
  position: absolute;
  right: -6px;
  left: -6px;
  height: 0;
  border-top: 1.5px dashed #f2d04c;
}

.sn-gauge-mark span {
  position: absolute;
  top: -11px;
  right: -3px;
  color: #f2d04c;
  font: 600 7px/1 'IBM Plex Mono', monospace;
}

.sn-gauge-readout {
  display: flex;
  width: 52px;
  margin-top: 8px;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  text-align: center;
}

.sn-gauge-readout b {
  color: #7fd39a;
  font: 700 15px/1 'IBM Plex Mono', monospace;
}

.sn-gauge.is-overflow .sn-gauge-readout b { color: #e0675a; }
.sn-gauge.is-empty .sn-gauge-readout b { color: var(--sn-muted); }

.sn-gauge-readout small {
  color: var(--sn-muted);
  font: 500 7px/1.15 'IBM Plex Mono', monospace;
}

.sn-gauge.is-focus .sn-gauge-bar { box-shadow: 0 0 0 1px var(--sn-smart), 0 0 16px rgba(255, 111, 181, 0.4); }

/* ---------- inspector ---------- */
.sn-inspector {
  position: relative;
  min-width: 0;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: var(--sn-panel);
  box-shadow: 0 18px 38px rgba(0, 0, 0, 0.25);
}

.sn-inspector-inner {
  display: flex;
  height: 100%;
  flex-direction: column;
  gap: 9px;
  padding: 14px 18px 14px;
}

.sn-fade-enter-active,
.sn-fade-leave-active { transition: opacity 160ms ease, transform 160ms ease; }
.sn-fade-enter-from { opacity: 0; transform: translateY(6px); }
.sn-fade-leave-to { opacity: 0; }

.sn-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}

.sn-chip {
  --chip: #9aa4a9;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 7px;
  border: 1px solid color-mix(in srgb, var(--chip) 55%, transparent);
  color: var(--chip);
  font-size: 9px;
  font-weight: 600;
  line-height: 1;
}

.sn-chip.is-accent { --chip: var(--sn-accent); }
.sn-chip.is-phase-plan,
.sn-chip.is-phase-evaluate { --chip: var(--sn-human); }
.sn-chip.is-phase-build { --chip: #b098ff; }
.sn-chip.is-owner-human { --chip: var(--sn-human); }
.sn-chip.is-owner-agent { --chip: #b098ff; }
.sn-chip.is-kind { --chip: #c3cbcf; }
.sn-issue-chip.is-shift { --chip: var(--sn-shift); }
.sn-issue-chip.is-slices { --chip: var(--sn-slices); }
.sn-issue-chip.is-smart { --chip: var(--sn-smart); }
.sn-problem-chip { --chip: #e0675a; font-family: 'IBM Plex Mono', monospace; }

.sn-context {
  margin-left: auto;
  color: #7fd39a;
  font: 600 9px/1 'IBM Plex Mono', monospace;
}

.sn-context.is-over { color: #e0675a; }

.sn-headline {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 14px;
}

.sn-command {
  color: var(--sn-accent);
  font: 700 26px/1 'IBM Plex Mono', monospace;
}

.sn-title {
  margin: 0;
  color: #f7f8f8;
  font: 700 26px/1.02 'Barlow Condensed', sans-serif;
  text-transform: uppercase;
}

.sn-headline.is-decision .sn-title { color: var(--sn-decision); font-size: 30px; }
.sn-headline.is-gate .sn-title { color: var(--sn-human); }

.sn-purpose {
  margin: 0;
  color: #c4ccd0;
  font-size: 13.5px;
  line-height: 1.38;
}

.sn-section-label {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--sn-muted);
  font-size: 8.5px;
  font-weight: 700;
}

.sn-section-label svg { font-size: 11px; }

.sn-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}

.sn-card {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 5px;
  padding: 7px 9px;
  border: 1px solid var(--sn-line);
  background: rgba(255, 255, 255, 0.025);
}

.sn-card p {
  margin: 0;
  color: #eef2f3;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.28;
}

.sn-card p small {
  display: block;
  margin-top: 2px;
  color: var(--sn-muted);
  font: 500 9.5px/1.2 'IBM Plex Mono', monospace;
}

.sn-card-guardrails { grid-column: span 1; }
.sn-cards > .sn-card:nth-child(3):nth-last-child(2) { grid-column: span 1; }

.sn-muted {
  color: var(--sn-muted) !important;
  font-size: 11px !important;
}

.sn-guardrails {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sn-guardrail {
  display: grid;
  grid-template-columns: 13px 74px 1fr;
  align-items: center;
  gap: 5px;
  color: #f0c27f;
}

.sn-guardrail svg { font-size: 12px; }
.sn-guardrail b { color: #f0c27f; font: 700 10px/1.1 'IBM Plex Mono', monospace; }
.sn-guardrail small { color: #c9d0d3; font-size: 10.5px; line-height: 1.2; }

.sn-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.sn-strip-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 7px;
  border: 1px solid var(--sn-line);
  font: 600 9px/1 'IBM Plex Mono', monospace;
}

.sn-strip-item svg { font-size: 12px; }
.sn-strip-item.is-validation { border-color: rgba(80, 194, 197, 0.5); color: var(--sn-shift); }
.sn-strip-item.is-gate { border-color: rgba(255, 255, 255, 0.3); color: #e2e7e9; }
.sn-strip-item.is-tools { color: #8fc0e6; }

.sn-cmd {
  display: inline-block;
  padding: 2px 5px;
  border: 1px solid rgba(255, 122, 0, 0.45);
  color: #ffb066;
  background: rgba(255, 122, 0, 0.08);
  font: 600 9.5px/1.1 'IBM Plex Mono', monospace;
}

.sn-cmd.is-muted {
  border-color: var(--sn-line);
  color: var(--sn-muted);
  background: transparent;
}

/* decision options */
.sn-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px;
}

.sn-option {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px;
  border: 1px solid rgba(230, 173, 86, 0.3);
  background: rgba(230, 173, 86, 0.04);
  text-align: left;
  transition: border-color 160ms ease, background 160ms ease, box-shadow 160ms ease;
}

.sn-option:hover,
.sn-option:focus-visible {
  outline: none;
  border-color: rgba(255, 122, 0, 0.7);
}

.sn-option.is-chosen {
  border-color: var(--sn-accent);
  background: rgba(255, 122, 0, 0.1);
  box-shadow: 0 0 0 1px var(--sn-accent);
}

.sn-option-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sn-option-head b {
  color: var(--sn-decision);
  font: 700 22px/1 'Barlow Condensed', sans-serif;
}

.sn-option.is-chosen .sn-option-head b { color: var(--sn-accent); }

.sn-option-head em {
  color: var(--sn-accent);
  font: 700 8.5px/1 'IBM Plex Mono', monospace;
  font-style: normal;
}

.sn-option-head em.is-take { color: var(--sn-muted); }

.sn-option-head small {
  margin-left: auto;
  color: var(--sn-muted);
  font: 600 8px/1 'IBM Plex Mono', monospace;
}

.sn-option-row {
  display: grid;
  grid-template-columns: 54px 1fr;
  gap: 6px;
  color: #e4e9eb;
  font-size: 12px;
  line-height: 1.28;
}

.sn-option-row i {
  padding-top: 2px;
  color: var(--sn-muted);
  font: 700 8px/1 'IBM Plex Mono', monospace;
  font-style: normal;
}

.sn-option-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.sn-option-warning {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  color: #e88a7e;
  font-size: 11px;
  line-height: 1.25;
}

.sn-option-warning svg { flex: none; margin-top: 1px; }

/* next + route */
.sn-next {
  display: flex;
  align-items: center;
  gap: 6px;
}

.sn-next-option {
  display: flex;
  min-width: 0;
  flex: 1;
  align-items: baseline;
  gap: 6px;
  padding: 5px 8px;
  border: 1px solid var(--sn-line);
  background: transparent;
  text-align: left;
}

.sn-next-option b { color: var(--sn-decision); font: 700 9.5px/1 'IBM Plex Mono', monospace; }
.sn-next-option span { overflow: hidden; color: #c4ccd0; font-size: 10.5px; text-overflow: ellipsis; white-space: nowrap; }
.sn-next-option i { margin-left: auto; color: var(--sn-muted); font: 600 9px/1 'IBM Plex Mono', monospace; font-style: normal; white-space: nowrap; }
.sn-next-option.is-chosen { border-color: var(--sn-accent); background: rgba(255, 122, 0, 0.08); }
.sn-next-option.is-chosen b { color: var(--sn-accent); }

.sn-route {
  display: flex;
  align-self: flex-start;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border: 1px dashed var(--sn-accent);
  color: var(--sn-accent);
  background: rgba(255, 122, 0, 0.06);
  font: 700 9.5px/1 'IBM Plex Mono', monospace;
}

.sn-route small { color: var(--sn-muted); font-weight: 500; }

/* example */
.sn-example {
  display: flex;
  min-height: 0;
  margin-top: auto;
  flex-direction: column;
  border: 1px solid rgba(255, 122, 0, 0.28);
  background: #0d0f10;
}

.sn-example-head {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px solid rgba(255, 122, 0, 0.2);
  background: rgba(255, 122, 0, 0.07);
  font: 600 8.5px/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.05em;
}

.sn-example-head span { color: #c99a6e; }
.sn-example-head b { color: var(--sn-accent); }

.sn-rows {
  display: flex;
  flex-direction: column;
  padding: 4px 10px 6px;
}

.sn-row {
  display: grid;
  grid-template-columns: 92px 1fr;
  gap: 8px;
  padding: 4px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  font-size: 12px;
  line-height: 1.3;
}

.sn-row:last-child { border-bottom: 0; }
.sn-row b { color: #9aa4a9; font: 700 9.5px/1.4 'IBM Plex Mono', monospace; }
.sn-row span { color: #e7ecee; font-family: 'IBM Plex Mono', monospace; font-size: 11px; }
.sn-row.is-accent span { color: #ffb066; }
.sn-row.is-ok span { color: #8fdba7; }
.sn-row.is-bad span { color: #ee8a7e; }
.sn-row.is-warn span { color: #f2d04c; }

.sn-qa {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 7px 10px;
}

.sn-qa-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.sn-qa-q { color: #e7ecee; font-size: 12px; }
.sn-qa-options { display: flex; flex: none; align-items: center; gap: 4px; }

.sn-qa-options span {
  padding: 2px 6px;
  border: 1px solid var(--sn-line);
  color: var(--sn-muted);
  font: 600 9.5px/1.2 'IBM Plex Mono', monospace;
}

.sn-qa-options span.is-answer {
  border-color: var(--sn-human);
  color: #0b0d0e;
  background: var(--sn-human);
}

.sn-qa-options em { color: var(--sn-accent); font: 600 9px/1 'IBM Plex Mono', monospace; font-style: normal; }

.sn-example-footer {
  padding: 5px 10px 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  color: #c99a6e;
  font: 600 9.5px/1.2 'IBM Plex Mono', monospace;
}

/* slices */
.sn-slices { padding: 7px 10px 8px; }

.sn-slices-grid {
  display: grid;
  grid-template-columns: 94px repeat(3, minmax(0, 1fr));
  gap: 2px 6px;
}

.sn-slices-corner { color: var(--sn-muted); font: 600 8px/1 'IBM Plex Mono', monospace; align-self: end; }

.sn-slices-ticket {
  padding: 3px 6px 4px;
  border-top: 3px solid var(--sn-slices);
  color: #e7ecee;
  background: rgba(242, 208, 76, 0.12);
  font-size: 10px;
  line-height: 1.15;
}

.sn-slices-ticket b { display: block; color: var(--sn-slices); font: 700 9.5px/1.1 'IBM Plex Mono', monospace; }

.sn-slices-layer {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.sn-slices-layer b { color: #d5dcdf; font: 700 9px/1.1 'IBM Plex Mono', monospace; }
.sn-slices-layer small { color: var(--sn-muted); font: 500 8px/1.1 'IBM Plex Mono', monospace; }

.sn-slices-cell {
  display: flex;
  align-items: center;
  padding: 3px 6px;
  border-right: 1px solid rgba(242, 208, 76, 0.5);
  border-left: 1px solid rgba(242, 208, 76, 0.5);
  color: #e7ecee;
  background: rgba(242, 208, 76, 0.05);
  font-size: 10.5px;
  line-height: 1.15;
}

.sn-slices-cell.is-hw { color: #8fc0e6; }

.sn-slices-anti {
  margin-top: 6px;
  padding: 4px 7px;
  border: 1px dashed rgba(224, 103, 90, 0.6);
  color: #ee8a7e;
  font: 500 10px/1.2 'IBM Plex Mono', monospace;
}

.sn-slices-anti b { margin-right: 6px; }

/* subagents */
.sn-subagents {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 10px 0;
}

.sn-subagents-lead {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #b098ff;
}

.sn-subagents-lead b { font: 700 10px/1 'IBM Plex Mono', monospace; }
.sn-subagents-lead small { color: var(--sn-muted); font-size: 11px; }

.sn-subagents-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 5px;
}

.sn-subagents-list span {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 5px 8px;
  border: 1px solid rgba(156, 124, 255, 0.35);
  border-left: 3px solid var(--sn-agent);
  background: rgba(156, 124, 255, 0.06);
}

.sn-subagents-list b { font: 700 9.5px/1.1 'IBM Plex Mono', monospace; }
.sn-subagents-list small { color: #c4ccd0; font-size: 11px; }
.sn-subagents .sn-example-footer { margin: 0 -10px; }

/* overview + issue */
.sn-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
}

.sn-legend-item {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #c4ccd0;
  font-size: 12px;
}

.sn-legend-swatch {
  display: flex;
  width: 30px;
  height: 18px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-left: 3px solid var(--sn-agent);
  color: var(--sn-agent);
  background: #181b1e;
  font-size: 11px;
}

.sn-legend-swatch.is-gate { border-left-color: var(--sn-human); color: var(--sn-human); }
.sn-legend-swatch.is-decision { border: 1px solid rgba(230, 173, 86, 0.55); border-radius: 9px; background: #221d14; }

.sn-overview-bands {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.sn-overview-bands div {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 7px 9px;
  border-left: 3px solid var(--sn-human);
  background: rgba(132, 207, 138, 0.06);
}

.sn-overview-bands div.is-build { border-left-color: var(--sn-agent); background: rgba(156, 124, 255, 0.08); }
.sn-overview-bands b { font: 700 11px/1 'IBM Plex Mono', monospace; }
.sn-overview-bands span { color: #c4ccd0; font-size: 11.5px; }

.sn-overview-issues {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-top: 2px;
}

.sn-overview-issue {
  --issue: var(--sn-shift);
  display: grid;
  grid-template-columns: 20px 130px 1fr;
  align-items: center;
  gap: 6px;
  padding: 7px 10px;
  border: 1px solid color-mix(in srgb, var(--issue) 40%, transparent);
  border-left: 3px solid var(--issue);
  font-size: 12.5px;
}

.sn-overview-issue.is-slices { --issue: var(--sn-slices); }
.sn-overview-issue.is-smart { --issue: var(--sn-smart); }
.sn-overview-issue svg { color: var(--issue); font-size: 16px; }
.sn-overview-issue b { color: var(--issue); font-size: 14px; }
.sn-overview-issue span { color: #c4ccd0; }

.sn-overview-axes {
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  color: var(--sn-muted);
  font: 600 9px/1 'IBM Plex Mono', monospace;
}

.sn-overview-axes span { display: flex; align-items: center; gap: 4px; }

.sn-points {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.sn-points li {
  position: relative;
  padding-left: 16px;
  color: #eef2f3;
  font-size: 13px;
}

.sn-points li::before {
  position: absolute;
  top: 0.55em;
  left: 2px;
  width: 7px;
  height: 7px;
  content: '';
  background: var(--lens, var(--sn-accent));
}

.sn-cost-ladder {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  align-items: end;
  gap: 5px;
  padding: 10px 12px 8px;
}

.sn-cost-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.sn-cost-step i {
  display: block;
  width: 100%;
  background: rgba(255, 255, 255, 0.14);
}

.sn-cost-step.is-now i { background: var(--sn-shift); }
.sn-cost-step.is-before i { background: repeating-linear-gradient(45deg, rgba(224, 103, 90, 0.85) 0 4px, rgba(224, 103, 90, 0.35) 4px 8px); }
.sn-cost-step b { color: #c4ccd0; font: 700 7.5px/1 'IBM Plex Mono', monospace; }
.sn-cost-step small { color: var(--sn-muted); font: 500 8px/1 'IBM Plex Mono', monospace; }

.sn-cost-legend {
  display: flex;
  grid-column: 1 / -1;
  justify-content: space-between;
  margin-top: 4px;
  font: 600 9px/1 'IBM Plex Mono', monospace;
}

.sn-cost-legend span { display: flex; align-items: center; gap: 4px; }
.sn-cost-legend .is-now { color: var(--sn-shift); }
.sn-cost-legend .is-before { color: #e0675a; }

.sn-zones {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 9px 12px;
}

.sn-zone-row {
  display: grid;
  grid-template-columns: 78px 1fr 170px;
  align-items: center;
  gap: 8px;
}

.sn-zone-row b { color: #d5dcdf; font: 700 9.5px/1 'IBM Plex Mono', monospace; }
.sn-zone-row small { color: var(--sn-muted); font: 500 9.5px/1 'IBM Plex Mono', monospace; }

.sn-zone-track {
  position: relative;
  height: 11px;
  background: linear-gradient(90deg, rgba(88, 183, 122, 0.12) 0 62%, rgba(214, 64, 50, 0.16) 62%);
}

.sn-zone-track i {
  position: absolute;
  inset: 0 auto 0 0;
  background: #58b77a;
}

.sn-zone-row.is-over .sn-zone-track i { background: linear-gradient(90deg, #58b77a 0 calc(62 / 91 * 100%), #e0675a calc(62 / 91 * 100%)); }
.sn-zone-row.is-over b,
.sn-zone-row.is-over small { color: #ee8a7e; }

.sn-zone-track em {
  position: absolute;
  top: -3px;
  bottom: -3px;
  border-left: 1.5px dashed #f2d04c;
}
</style>
