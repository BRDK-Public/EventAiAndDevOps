<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'
import { problems } from './skillNavigator.data'

const props = withDefaults(defineProps<{
  recap?: boolean
  solved?: string[]
}>(), { recap: false, solved: () => [] })

const { $clicks } = useSlideContext()
const shown = computed(() => props.recap
  ? problems.length
  : Math.min(problems.length, Math.max(0, $clicks.value ?? 0)))
const stamped = computed(() => props.recap && ($clicks.value ?? 0) >= 1)

function state(index: number, id: string) {
  const isSolved = stamped.value && props.solved.includes(id)
  return {
    'is-hidden': index >= shown.value,
    'is-current': !props.recap && index === shown.value - 1,
    'is-solved': isSolved,
  }
}
</script>

<template>
  <section class="skill-problem-list" aria-label="Eight problems we hit with agents">
    <span v-if="!recap" class="spl-count">{{ shown }}/{{ problems.length }}</span>
    <article
      v-for="(problem, index) in problems"
      :key="problem.id"
      class="spl-card"
      :class="state(index, problem.id)"
    >
      <span class="spl-id">{{ problem.id }}</span>
      <div class="spl-copy">
        <b>{{ problem.title }}.</b>
        <p>{{ problem.detail }}</p>
      </div>
      <span v-if="solved.includes(problem.id)" class="spl-stamp" aria-hidden="true">SOLVED</span>
    </article>
  </section>
</template>

<style scoped>
.skill-problem-list {
  --spl-red: #e0675a;
  --spl-green: #6cc58a;
  position: relative;
  display: grid;
  height: 570px;
  margin-top: 18px;
  grid-auto-flow: column;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(4, minmax(0, 1fr));
  gap: 12px 18px;
  font-family: 'IBM Plex Sans', sans-serif;
}

.spl-count {
  position: absolute;
  top: -26px;
  right: 0;
  color: #7e888e;
  font: 600 12px/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.08em;
}

.spl-card {
  display: flex;
  align-items: center;
  gap: 20px;
  min-height: 0;
  padding: 14px 22px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-left: 4px solid var(--spl-red);
  background: #121517;
  transition: opacity 320ms ease, transform 320ms ease, box-shadow 320ms ease, border-color 320ms ease;
}

.spl-card.is-hidden {
  opacity: 0.18;
}

.spl-card.is-hidden .spl-copy {
  visibility: hidden;
}

.spl-card.is-current {
  border-color: var(--spl-red);
  box-shadow: 0 0 0 1px var(--spl-red), 0 0 26px rgba(224, 103, 90, 0.28);
  transform: translateY(-2px);
}

.spl-id {
  flex: none;
  width: 52px;
  color: var(--spl-red);
  font: 700 40px/1 'Barlow Condensed', sans-serif;
}

.spl-copy {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.spl-copy b {
  color: #f4f6f7;
  font-size: 22px;
  line-height: 1.15;
}

.spl-copy p {
  margin: 0;
  color: #aab3b7;
  font-size: 15.5px;
  line-height: 1.35;
}

.spl-card {
  position: relative;
}

.spl-card.is-solved {
  border-left-color: var(--spl-green);
}

.spl-card.is-solved .spl-id {
  color: var(--spl-green);
}

.spl-card.is-solved .spl-copy {
  opacity: 0.55;
}

.spl-stamp {
  position: absolute;
  top: 50%;
  right: 26px;
  padding: 6px 16px 4px;
  border: 4px solid var(--spl-green);
  border-radius: 6px;
  color: var(--spl-green);
  font: 700 38px/1 'Barlow Condensed', sans-serif;
  letter-spacing: 0.12em;
  opacity: 0;
  transform: translateY(-50%) rotate(-12deg) scale(2.4);
  pointer-events: none;
  transition: opacity 180ms ease-out, transform 260ms cubic-bezier(0.2, 1.6, 0.4, 1);
}

.spl-card.is-solved .spl-stamp {
  opacity: 0.92;
  transform: translateY(-50%) rotate(-12deg) scale(1);
}
</style>
