<script setup lang="ts">
import { UDivider } from '@uilo/kit-divider';
</script>

<template>
  <div class="divider-basic">
    <p>基础分割线用于划分内容区块，不携带额外文案。</p>
    <UDivider />
    <p>分割线会自动继承容器宽度，并与上下内容保持间距。</p>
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
