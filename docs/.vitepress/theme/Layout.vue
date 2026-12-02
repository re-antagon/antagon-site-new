<template>
  <DefaultTheme.Layout>
    <template #layout-bottom>
      <ConsentBanner />
    </template>
  </DefaultTheme.Layout>
</template>

<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import ConsentBanner from './ConsentBanner.vue'
</script>