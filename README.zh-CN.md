# UDivider 分割线

[English](https://github.com/UiloOrg/kit-divider/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

分隔内容区域。

- 分类：布局
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-divider](https://github.com/UiloOrg/kit-divider)

## 安装

```bash
pnpm add @uilo/kit-divider
```

## 使用

```vue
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
```

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：文字、虚线与自定义内容

## API

### 属性

| 属性           | 类型                 | 默认值         | 说明                                                     |
| -------------- | -------------------- | -------------- | -------------------------------------------------------- |
| `orientation?` | `DividerOrientation` | `'horizontal'` | 分割线方向：`horizontal` 为水平线，`vertical` 为垂直线。 |
| `text?`        | `string`             | `—`            | 中间文本。                                               |
| `dashed?`      | `boolean`            | `false`        | 是否虚线。                                               |

### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `default` | —    | 自定义中间内容。 |

### 类型定义

#### `DividerOrientation`

分割线方向。

```ts
'horizontal' | 'vertical';
```
