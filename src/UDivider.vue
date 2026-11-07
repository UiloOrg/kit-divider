<script setup lang="ts">
import type { Props, Slots } from './divider.types';

withDefaults(defineProps<Props>(), {
  orientation: 'horizontal',
  text: '',
  dashed: false,
});
defineSlots<Slots>();
</script>

<template>
  <div
    class="u-divider"
    :class="[`u-divider--${orientation}`, { 'is-dashed': dashed }]"
    role="separator"
    :aria-orientation="orientation"
  >
    <span v-if="text || $slots.default" class="u-divider__text">
      <slot>{{ text }}</slot>
    </span>
  </div>
</template>

<style scoped>
.u-divider {
  border-color: var(--uilo-color-border-default);
}

.u-divider--horizontal {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  width: 100%;
  margin: var(--uilo-space-4) 0;
  border-top: 1px solid var(--uilo-color-border-default);
}

.u-divider--horizontal.is-dashed {
  border-top-style: dashed;
}

.u-divider--vertical {
  display: inline-block;
  width: 1px;
  height: 1em;
  border-left: 1px solid var(--uilo-color-border-default);
  vertical-align: middle;
}

.u-divider--vertical.is-dashed {
  border-left-style: dashed;
}

.u-divider__text {
  flex-shrink: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
