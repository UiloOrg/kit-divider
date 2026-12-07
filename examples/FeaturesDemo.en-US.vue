<script setup lang="ts">
import { UDivider } from '@uilo/kit-divider';
</script>

<template>
  <div class="divider-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Center text</h3>
      <UDivider text="Section title" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Dashed</h3>
      <UDivider dashed />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Vertical line</h3>
      <div class="divider-features__row">
        <span>Edit</span>
        <UDivider orientation="vertical" />
        <span>Preview</span>
        <UDivider orientation="vertical" dashed />
        <span>Share</span>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Text alignment</h3>
      <UDivider text="Start" text-align="start" size="sm" />
      <UDivider text="End" text-align="end" size="sm" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Dotted</h3>
      <UDivider variant="dotted" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom content</h3>
      <UDivider>
        <span class="divider-features__badge">New version</span>
      </UDivider>
    </section>
  </div>
</template>

<style scoped>
.divider-features {
  display: grid;
  gap: var(--uilo-space-4);
}

.divider-features__row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  height: var(--uilo-size-32);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.divider-features__badge {
  padding: calc(var(--uilo-space-1) / 2) var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
