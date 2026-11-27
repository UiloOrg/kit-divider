<script lang="ts">
/**
 * 分割线方向。
 * @en Divider orientation.
 */
export type DividerOrientation = 'horizontal' | 'vertical';

/** 分割线属性。 */
export interface Props {
  /**
   * 分割线方向：`horizontal` 为水平线，`vertical` 为垂直线。
   * @default 'horizontal'
   */
  orientation?: DividerOrientation;
  /** 中间文本。 */
  text?: string;
  /**
   * 是否虚线。
   * @default false
   */
  dashed?: boolean;
}

/** 分割线插槽。 */
export interface Slots {
  /** 自定义中间内容。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<Props>(), {
  orientation: 'horizontal',
  text: '',
  dashed: false,
});
const slots = defineSlots<Slots>();
const hasText = computed(() => Boolean(props.text || slots.default));
</script>

<template>
  <div
    class="u-divider"
    :class="[`u-divider--${orientation}`, { 'is-dashed': dashed, 'has-text': hasText }]"
    role="separator"
    :aria-orientation="orientation"
  >
    <span v-if="text || $slots.default" class="u-divider__text">
      <slot>{{ text }}</slot>
    </span>
  </div>
</template>

<style scoped>
.u-divider--horizontal {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  width: 100%;
  margin: var(--uilo-space-4) 0;
}

.u-divider--horizontal::before,
.u-divider--horizontal::after {
  content: '';
  flex: 1;
  border-top: 1px solid var(--uilo-color-border-default);
}

.u-divider--horizontal:not(.has-text)::after {
  display: none;
}

.u-divider--horizontal.is-dashed::before,
.u-divider--horizontal.is-dashed::after {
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
