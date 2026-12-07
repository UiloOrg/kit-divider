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
  /**
   * 线型；优先于 `dashed`。
   * @en Line variant; takes precedence over `dashed`.
   */
  variant?: 'solid' | 'dashed' | 'dotted';
  /**
   * 文本位置。
   * @default 'center'
   * @en Text placement.
   */
  textAlign?: 'start' | 'center' | 'end';
  /**
   * 水平分割线间距。
   * @en Horizontal divider spacing.
   */
  size?: 'sm' | 'md' | 'lg';
}

/** 分割线插槽。 */
export interface Slots {
  /** 自定义中间内容。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  orientation: 'horizontal',
  text: '',
  dashed: false,
  textAlign: 'center',
});
const props = useComponentProps('UDivider', rawProps);
const slots = defineSlots<Slots>();
const hasText = computed(() => Boolean(props.text || slots.default));
const lineVariant = computed(() => props.variant ?? (props.dashed ? 'dashed' : 'solid'));
</script>

<template>
  <div
    class="u-divider"
    :class="[
      `u-divider--${orientation}`,
      `u-divider--align-${textAlign}`,
      {
        'is-dashed': lineVariant === 'dashed',
        'is-dotted': lineVariant === 'dotted',
        'has-text': hasText,
        [`u-divider--${size}`]: size,
      },
    ]"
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
  border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-divider--horizontal:not(.has-text)::after {
  display: none;
}

.u-divider--horizontal.is-dashed::before,
.u-divider--horizontal.is-dashed::after {
  border-top-style: dashed;
}

.u-divider--horizontal.is-dotted::before,
.u-divider--horizontal.is-dotted::after {
  border-top-style: dotted;
}

.u-divider--horizontal.u-divider--sm {
  margin: var(--uilo-space-2) 0;
}

.u-divider--horizontal.u-divider--lg {
  margin: var(--uilo-space-6) 0;
}

.u-divider--horizontal.u-divider--align-start::before {
  flex: 0 0 5%;
}

.u-divider--horizontal.u-divider--align-end::after {
  flex: 0 0 5%;
}

.u-divider--vertical {
  display: inline-block;
  width: var(--uilo-border-width-hairline);
  height: 1em;
  border-left: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  vertical-align: middle;
}

.u-divider--vertical.is-dashed {
  border-left-style: dashed;
}

.u-divider--vertical.is-dotted {
  border-left-style: dotted;
}

.u-divider__text {
  flex-shrink: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
