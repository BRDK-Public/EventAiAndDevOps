<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'
import {
  SMART_ZONE_LIMIT,
  costLadder,
  issueLeads,
  issueSkills,
  issues,
  pillarProblems,
  problemById,
  sliceLayers,
  sliceTickets,
  zoneBars,
} from './skillNavigator.data'

const { $clicks } = useSlideContext()
const clicks = computed(() => Math.max(0, $clicks.value ?? 0))

// Slide order differs from the navigator lenses: vertical slices close the argument.
const pillars = (['shift', 'smart', 'slices'] as const).map(id => issues.find(issue => issue.id === id)!)

const maxCost = Math.max(...costLadder.map(stage => stage.cost))
const validatedStages = 4

// Horizontal plan: each layer is built in turn, and nothing runs before the hardware meets it at FAT.
const horizontal = [
  { id: 'plc', label: 'PLC', from: 0, to: 34 },
  { id: 'hmi', label: 'HMI', from: 30, to: 56 },
  { id: 'io', label: 'I/O', from: 50, to: 70 },
  { id: 'hw', label: 'HW', from: 72, to: 90 },
  { id: 'test', label: 'TEST', from: 84, to: 100 },
]

// Short row labels match the gantt above and leave room for single-line cells.
const shortLayer: Record<string, string> = { hmi: 'HMI', plc: 'PLC', io: 'I/O', hw: 'HW', test: 'TEST' }

function state(index: number) {
  return {
    'is-hidden': clicks.value <= index,
    'is-current': clicks.value === index + 1,
  }
}
</script>

<template>
  <div class="skill-problems">
    <section class="sp-grid" aria-label="Three pillars the workflow stands on">
      <article
        v-for="(issue, index) in pillars"
        :key="issue.id"
        class="sp-card"
        :class="[`is-${issue.id}`, state(index)]"
      >
        <header class="sp-head">
          <span class="sp-number">0{{ index + 1 }}</span>
          <span class="sp-icon" aria-hidden="true">
            <mdi-arrow-left-bold-outline v-if="issue.id === 'shift'" />
            <mdi-view-column-outline v-else-if="issue.id === 'slices'" />
            <mdi-brain v-else />
          </span>
          <span class="sp-label"><b>{{ issue.label }}</b><small>{{ issue.short }}</small></span>
        </header>

        <h2 class="sp-headline">{{ issue.headline }}</h2>
        <p class="sp-lead">{{ issueLeads[issue.id] }}</p>

        <div class="sp-visual">
          <!-- SHIFT LEFT: cost of change -->
          <template v-if="issue.id === 'shift'">
            <span class="sp-visual-label">COST TO FIX ONE MISUNDERSTANDING</span>
            <div class="sp-ladder">
              <div
                v-for="(stage, stageIndex) in costLadder"
                :key="stage.label"
                class="sp-step"
                :class="{ 'is-now': stageIndex < validatedStages, 'is-before': stage.label === 'COMMISSIONING' }"
              >
                <span class="sp-step-mark">
                  <mdi-check-circle v-if="stageIndex < validatedStages" />
                  <mdi-close-circle v-else-if="stage.label === 'COMMISSIONING'" />
                </span>
                <em v-if="stageIndex === 0">≈ 1 question</em>
                <em v-else-if="stage.label === 'COMMISSIONING'">≈ 1 site visit</em>
                <i :style="{ height: `${(stage.cost / maxCost) * 118 + 4}px` }"></i>
                <b>{{ stage.short }}</b>
              </div>
            </div>
            <div class="sp-legend">
              <span class="is-now"><mdi-check-circle /> we validate here now</span>
              <span class="is-before"><mdi-close-circle /> where we used to find it</span>
            </div>
          </template>

          <!-- VERTICAL SLICES: horizontal plan vs vertical tickets -->
          <template v-else-if="issue.id === 'slices'">
            <span class="sp-visual-label">HORIZONTAL · LAYER BY LAYER</span>
            <div class="sp-gantt">
              <div v-for="bar in horizontal" :key="bar.id" class="sp-gantt-row">
                <b>{{ bar.label }}</b>
                <span class="sp-gantt-track">
                  <i :class="{ 'is-hw': bar.id === 'hw' }" :style="{ left: `${bar.from}%`, width: `${bar.to - bar.from}%` }"></i>
                </span>
              </div>
              <span class="sp-gantt-first"><mdi-close-circle /> first run at FAT</span>
            </div>

            <span class="sp-visual-label">VERTICAL · TICKET BY TICKET</span>
            <div class="sp-slices">
              <span class="sp-slices-corner"></span>
              <span v-for="ticket in sliceTickets" :key="ticket.id" class="sp-slices-ticket">{{ ticket.id }}</span>
              <template v-for="layer in sliceLayers" :key="layer.id">
                <span class="sp-slices-layer" :class="{ 'is-hw': layer.id === 'hw' }">{{ shortLayer[layer.id] ?? layer.label }}</span>
                <span
                  v-for="ticket in sliceTickets"
                  :key="`${ticket.id}-${layer.id}`"
                  class="sp-slices-cell"
                  :class="{ 'is-hw': layer.id === 'hw' }"
                >{{ ticket.cells[layer.id] }}</span>
              </template>
              <span class="sp-slices-corner"></span>
              <span v-for="ticket in sliceTickets" :key="`${ticket.id}-runs`" class="sp-slices-runs"><mdi-check-circle /> runs day 1</span>
            </div>
          </template>

          <!-- SMART ZONE: context per window -->
          <template v-else>
            <span class="sp-visual-label">ONE CONTEXT WINDOW</span>
            <div class="sp-window">
              <span class="sp-window-smart" :style="{ width: `${SMART_ZONE_LIMIT}%` }">SMART ZONE · sharp</span>
              <span class="sp-window-dumb">DUMB ZONE · sloppy</span>
              <em :style="{ left: `${SMART_ZONE_LIMIT}%` }">~125K</em>
            </div>

            <span class="sp-visual-label">CONTEXT USED PER WINDOW</span>
            <div class="sp-zones">
              <div
                v-for="bar in zoneBars"
                :key="bar.label"
                class="sp-zone-row"
                :class="{ 'is-over': bar.value > SMART_ZONE_LIMIT }"
              >
                <b>{{ bar.label }}</b>
                <span class="sp-zone-track"><i :style="{ width: `${bar.value}%` }"></i><em :style="{ left: `${SMART_ZONE_LIMIT}%` }"></em></span>
                <small>{{ bar.value }}%</small>
              </div>
            </div>
          </template>
        </div>

        <div class="sp-answer">
          <div class="sp-answer-head">
            <span class="sp-answer-label">HOW THE WORKFLOW DOES IT</span>
            <span class="sp-fixes">
              <small>FIXES</small>
              <i v-for="id in pillarProblems[issue.id]" :key="id" :title="problemById[id].title">{{ id }}</i>
            </span>
          </div>
          <ul>
            <li v-for="point in issue.points" :key="point">{{ point }}</li>
          </ul>
          <div class="sp-skills">
            <span v-for="skill in issueSkills[issue.id]" :key="skill">{{ skill }}</span>
          </div>
        </div>
      </article>
    </section>

    <div class="sp-foundation" aria-label="Common foundation">
      <span>THE FOUNDATION</span>
      <b><mdi-check-circle /> Predictable output</b>
      <i></i>
      <b><mdi-check-circle /> Easy validation</b>
      <i></i>
      <b><mdi-check-circle /> Fast deployment</b>
    </div>
  </div>
</template>

<style scoped>
.skill-problems {
  --sp-panel: #121517;
  --sp-muted: #7e888e;
  --sp-shift: #50c2c5;
  --sp-slices: #f2d04c;
  --sp-smart: #ff6fb5;
  --sp-ok: #58b77a;
  --sp-bad: #e0675a;
  display: flex;
  width: 100%;
  height: 590px;
  margin-top: 10px;
  flex-direction: column;
  gap: 12px;
  color: #e7ecee;
  font-family: 'IBM Plex Sans', sans-serif;
}

.sp-grid {
  display: grid;
  min-height: 0;
  flex: 1;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: minmax(0, 1fr);
  gap: 18px;
}

.sp-card {
  --issue: var(--sp-shift);
  display: flex;
  min-width: 0;
  min-height: 0;
  flex-direction: column;
  gap: 8px;
  padding: 12px 18px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-top: 3px solid var(--issue);
  background: var(--sp-panel);
  box-shadow: 0 18px 38px rgba(0, 0, 0, 0.25);
  transition: opacity 320ms ease, box-shadow 320ms ease, border-color 320ms ease;
}

.sp-card.is-slices { --issue: var(--sp-slices); }
.sp-card.is-smart { --issue: var(--sp-smart); }

.sp-card.is-current {
  border-color: color-mix(in srgb, var(--issue) 60%, transparent);
  border-top-color: var(--issue);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--issue) 40%, transparent), 0 0 32px color-mix(in srgb, var(--issue) 18%, transparent);
}

.sp-card.is-hidden { opacity: 0.2; }
.sp-card.is-hidden > :not(.sp-head) { visibility: hidden; }

.sp-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sp-number {
  color: var(--issue);
  font: 700 34px/1 'Barlow Condensed', sans-serif;
}

.sp-icon {
  display: flex;
  width: 30px;
  height: 30px;
  align-items: center;
  justify-content: center;
  border: 1px solid color-mix(in srgb, var(--issue) 55%, transparent);
  color: var(--issue);
  font-size: 18px;
}

.sp-label {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sp-label b {
  color: var(--issue);
  font: 700 24px/1 'Barlow Condensed', sans-serif;
  text-transform: uppercase;
}

.sp-label small {
  color: var(--sp-muted);
  font: 500 10px/1 'IBM Plex Mono', monospace;
}

.sp-answer-head {
  display: flex;
  align-items: center;
  height: 9px;
}

.sp-fixes {
  display: flex;
  align-items: center;
  gap: 3px;
  margin-left: auto;
}

.sp-fixes small {
  color: var(--sp-muted);
  font: 600 8.5px/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.08em;
}

.sp-fixes i {
  padding: 2px 4px;
  border: 1px solid color-mix(in srgb, #e0675a 55%, transparent);
  border-radius: 3px;
  color: #e0675a;
  font: 600 9px/1 'IBM Plex Mono', monospace;
  font-style: normal;
}

.sp-headline {
  margin: 2px 0 0;
  color: #f7f8f8;
  font: 700 22px/1.05 'Barlow Condensed', sans-serif;
  text-transform: uppercase;
}

.sp-lead {
  min-height: 38px;
  margin: 0;
  color: #c4ccd0;
  font-size: 13px;
  line-height: 1.4;
}

.sp-visual {
  display: flex;
  min-height: 0;
  flex: 1;
  flex-direction: column;
  gap: 7px;
  padding: 10px 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #0e1012;
}

.sp-visual-label,
.sp-answer-label {
  color: var(--sp-muted);
  font: 600 8.5px/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.08em;
}

/* ---------- shift left ---------- */
.sp-ladder {
  display: grid;
  flex: 1;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  align-items: end;
  gap: 5px;
}

.sp-step {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.sp-step i {
  width: 100%;
  background: linear-gradient(0deg, #3b4044, #555b60);
}

.sp-step.is-now i { background: linear-gradient(0deg, #2e7d6a, var(--sp-shift)); }
.sp-step.is-before i {
  background: repeating-linear-gradient(135deg, rgba(224, 103, 90, 0.85) 0 4px, rgba(224, 103, 90, 0.35) 4px 8px);
}

.sp-step b {
  color: #9aa4a9;
  font: 600 7.5px/1 'IBM Plex Mono', monospace;
  white-space: nowrap;
}

.sp-step.is-now b { color: var(--sp-shift); }
.sp-step.is-before b { color: var(--sp-bad); }

.sp-step-mark {
  height: 14px;
  font-size: 13px;
}

.sp-step.is-now .sp-step-mark { color: var(--sp-shift); }
.sp-step.is-before .sp-step-mark { color: var(--sp-bad); }

.sp-step em {
  position: absolute;
  top: -16px;
  color: var(--sp-shift);
  font: 600 8.5px/1 'IBM Plex Mono', monospace;
  font-style: normal;
  white-space: nowrap;
}

.sp-step:first-child em { left: 0; }
.sp-step.is-before em { right: -6px; color: var(--sp-bad); }

.sp-legend {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font: 500 9px/1 'IBM Plex Mono', monospace;
}

.sp-legend span { display: inline-flex; align-items: center; gap: 4px; }
.sp-legend .is-now { color: var(--sp-shift); }
.sp-legend .is-before { color: var(--sp-bad); }

/* ---------- vertical slices ---------- */
.sp-gantt {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin-bottom: 4px;
}

.sp-gantt-row {
  display: grid;
  grid-template-columns: 34px 1fr;
  align-items: center;
  gap: 6px;
}

.sp-gantt-row b {
  color: #9aa4a9;
  font: 600 8px/1 'IBM Plex Mono', monospace;
}

.sp-gantt-track {
  position: relative;
  height: 6px;
  background: rgba(255, 255, 255, 0.04);
}

.sp-gantt-track i {
  position: absolute;
  top: 0;
  bottom: 0;
  background: rgba(154, 164, 169, 0.55);
}

.sp-gantt-track i.is-hw { background: rgba(224, 103, 90, 0.75); }

.sp-gantt-first {
  position: absolute;
  top: -1px;
  right: 0;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: var(--sp-bad);
  font: 600 8.5px/1 'IBM Plex Mono', monospace;
}

.sp-slices {
  display: grid;
  flex: 1;
  grid-template-columns: 30px repeat(3, minmax(0, 1fr));
  grid-auto-rows: minmax(0, auto);
  gap: 3px;
}

.sp-slices-ticket {
  padding: 3px 0;
  border: 1px solid rgba(242, 208, 76, 0.55);
  color: var(--sp-slices);
  background: rgba(242, 208, 76, 0.1);
  font: 700 9.5px/1 'IBM Plex Mono', monospace;
  text-align: center;
}

.sp-slices-layer {
  display: flex;
  align-items: center;
  color: #9aa4a9;
  font: 600 7.5px/1.05 'IBM Plex Mono', monospace;
}

.sp-slices-layer.is-hw { color: #ffb066; }

.sp-slices-cell {
  display: flex;
  align-items: center;
  min-height: 16px;
  padding: 1px 3px;
  border-right: 1px solid rgba(242, 208, 76, 0.4);
  border-left: 1px solid rgba(242, 208, 76, 0.4);
  background: rgba(242, 208, 76, 0.05);
  color: #d4dadd;
  font-size: 8.5px;
  line-height: 1.05;
  white-space: nowrap;
}

.sp-slices-cell.is-hw { color: #ffcf9e; background: rgba(255, 122, 0, 0.1); }

.sp-slices-runs {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  color: var(--sp-ok);
  font: 600 8px/1 'IBM Plex Mono', monospace;
}

/* ---------- smart zone ---------- */
.sp-window {
  position: relative;
  display: flex;
  height: 30px;
  margin: 0 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  font: 700 8.5px/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.06em;
}

.sp-window span {
  display: flex;
  align-items: center;
  justify-content: center;
}

.sp-window-smart { background: rgba(88, 183, 122, 0.22); color: #8fe0aa; }
.sp-window-dumb { flex: 1; background: rgba(214, 64, 50, 0.24); color: #f19a8f; }

.sp-window em {
  position: absolute;
  top: -4px;
  bottom: -14px;
  padding: 34px 0 0 3px;
  border-left: 1.5px dashed #f2d04c;
  color: #f2d04c;
  font: 600 8px/1 'IBM Plex Mono', monospace;
  font-style: normal;
}

.sp-zones {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-around;
  gap: 4px;
}

.sp-zone-row {
  display: grid;
  grid-template-columns: 70px 1fr 32px;
  align-items: center;
  gap: 7px;
}

.sp-zone-row b {
  color: #c4ccd0;
  font: 600 9px/1 'IBM Plex Mono', monospace;
}

.sp-zone-row small {
  color: #8fe0aa;
  font: 600 9.5px/1 'IBM Plex Mono', monospace;
  text-align: right;
}

.sp-zone-track {
  position: relative;
  height: 11px;
  background: rgba(255, 255, 255, 0.05);
}

.sp-zone-track i {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  background: linear-gradient(90deg, #3f9b63, #7fd39a);
}

.sp-zone-track em {
  position: absolute;
  top: -3px;
  bottom: -3px;
  border-left: 1.5px dashed #f2d04c;
}

.sp-zone-row.is-over b,
.sp-zone-row.is-over small { color: var(--sp-bad); }
.sp-zone-row.is-over .sp-zone-track i {
  background: linear-gradient(90deg, #3f9b63 0 calc(62 / 91 * 100%), #e0675a calc(62 / 91 * 100%));
}

/* ---------- answer ---------- */
.sp-answer {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.sp-answer ul {
  display: flex;
  margin: 0;
  padding: 0;
  flex-direction: column;
  gap: 4px;
  list-style: none;
}

.sp-answer li {
  position: relative;
  padding-left: 14px;
  color: #dfe5e8;
  font-size: 12.5px;
  line-height: 1.3;
}

.sp-answer li::before {
  content: '';
  position: absolute;
  top: 5px;
  left: 0;
  width: 6px;
  height: 6px;
  background: var(--issue);
}

.sp-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 2px;
}

.sp-skills span {
  padding: 3px 6px;
  border: 1px solid rgba(255, 122, 0, 0.45);
  color: #ffb066;
  background: rgba(255, 122, 0, 0.08);
  font: 600 10px/1.1 'IBM Plex Mono', monospace;
}

.sp-foundation {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 22px;
  padding: 7px 16px;
  border: 1px solid rgba(88, 183, 122, 0.5);
  border-top: 3px solid var(--sp-ok);
  background: rgba(88, 183, 122, 0.1);
}

.sp-foundation span {
  margin-right: auto;
  color: var(--sp-muted);
  font: 600 9.5px/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.08em;
}

.sp-foundation b {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #8fe0aa;
  font: 700 22px/1 'Barlow Condensed', sans-serif;
  text-transform: uppercase;
}

.sp-foundation i {
  width: 1px;
  height: 18px;
  background: rgba(88, 183, 122, 0.5);
}

.sp-foundation span + b { margin-left: 0; }
.sp-foundation b:last-child { margin-right: auto; }
</style>
