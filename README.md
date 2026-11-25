# UDivider Divider

English | [简体中文](https://github.com/UiloOrg/kit-divider/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Separates content areas.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-divider](https://github.com/UiloOrg/kit-divider)

## Install

```bash
pnpm add @uilo/kit-divider
```

## Usage

```vue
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
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Text, dashed and custom content

## API

### Props

| Prop           | Type                 | Default        | Description                                                                              |
| -------------- | -------------------- | -------------- | ---------------------------------------------------------------------------------------- |
| `orientation?` | `DividerOrientation` | `'horizontal'` | Divider orientation: `horizontal` for a horizontal line, `vertical` for a vertical line. |
| `text?`        | `string`             | `—`            | Center text.                                                                             |
| `dashed?`      | `boolean`            | `false`        | Whether dashed.                                                                          |

### Slots

| Slot      | Payload | Description            |
| --------- | ------- | ---------------------- |
| `default` | —       | Custom center content. |

### Type definitions

#### `DividerOrientation`

分割线方向。

```ts
'horizontal' | 'vertical';
```
