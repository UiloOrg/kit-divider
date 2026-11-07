# UDivider Divider

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Separates content areas.

- Category：Layout
- Since：0.1.0
- Docs：[divider](../../../docs/en/components/divider.md)

## Install

```bash
pnpm add @uilo/kit-divider
```

Import styles：

```ts
import '@uilo/kit-divider/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UDivider } from '@uilo/kit-divider';
</script>

<template>
  <UDivider text="Group" />
</template>
```

## API

### Props

| Prop           | Type                 | Default        | Description     |
| -------------- | -------------------- | -------------- | --------------- |
| `orientation?` | `DividerOrientation` | `'horizontal'` | Orientation.    |
| `text?`        | `string`             | `—`            | Center text.    |
| `dashed?`      | `boolean`            | `false`        | Whether dashed. |

### Slots

| Slot      | Description            |
| --------- | ---------------------- |
| `default` | Custom center content. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
