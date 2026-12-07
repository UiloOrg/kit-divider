<script setup lang="ts">
import { UDivider } from '@uilo/kit-divider';
</script>

<template>
  <div class="divider-features">
    <section class="demo-item">
      <h3 class="demo-item__title">中间文字</h3>
      <UDivider text="分组标题" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">虚线</h3>
      <UDivider dashed />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">垂直分割线</h3>
      <div class="divider-features__row">
        <span>编辑</span>
        <UDivider orientation="vertical" />
        <span>预览</span>
        <UDivider orientation="vertical" dashed />
        <span>分享</span>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">文本对齐</h3>
      <UDivider text="左对齐" text-align="start" size="sm" />
      <UDivider text="右对齐" text-align="end" size="sm" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">点状</h3>
      <UDivider variant="dotted" />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义内容</h3>
      <UDivider>
        <span class="divider-features__badge">新版本</span>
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
