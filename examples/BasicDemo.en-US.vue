<script setup lang="ts">
import { UDivider } from '@uilo/kit-divider';
</script>

<template>
  <div class="divider-basic">
    <p>A basic divider separates content blocks without extra copy.</p>
    <UDivider />
    <p>The divider fills the container width and keeps spacing above and below.</p>
  </div>
</template>

<style scoped>
.divider-basic {
  display: grid;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-relaxed);
}

.divider-basic p {
  margin: 0;
}
</style>
