# UDivider 分割线

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

分隔内容区域。

- 分类：布局
- 起始版本：0.1.0
- 文档：[divider](../../../docs/components/divider.md)

## 安装

```bash
pnpm add @uilo/kit-divider
```

按需引入样式：

```ts
import '@uilo/kit-divider/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UDivider } from '@uilo/kit-divider';
</script>

<template>
  <UDivider text="分组" />
</template>
```

## API

### 属性

| 属性           | 类型                 | 默认值         | 说明       |
| -------------- | -------------------- | -------------- | ---------- |
| `orientation?` | `DividerOrientation` | `'horizontal'` | 方向。     |
| `text?`        | `string`             | `—`            | 中间文本。 |
| `dashed?`      | `boolean`            | `false`        | 是否虚线。 |

### 插槽

| 插槽      | 说明             |
| --------- | ---------------- |
| `default` | 自定义中间内容。 |

## 示例

- `BasicDemo.vue`：基础用法
