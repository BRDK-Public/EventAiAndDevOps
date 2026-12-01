<script setup lang="ts">
// In dev, vite.config.ts redirects this path to the local skills.sh proxy.
const iframeSource = import.meta.env.DEV ? '/__skills-embed' : 'https://www.skills.sh/'
</script>

<template>
  <div class="skills-embed-frame" aria-label="Embedded skills.sh open agent skills ecosystem">
    <div class="skills-embed-chrome">
      <div class="skills-embed-dots"><i></i><i></i><i></i></div>
      <span>skills.sh · open agent skills ecosystem</span>
      <a href="https://www.skills.sh/" target="_blank" rel="noreferrer">OPEN ↗</a>
    </div>
    <iframe
      v-if="iframeSource"
      :src="iframeSource"
      title="skills.sh open agent skills ecosystem"
      loading="eager"
      referrerpolicy="strict-origin-when-cross-origin"
    ></iframe>
  </div>
</template>