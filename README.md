# VK Components - Vue 3 企业级UI组件库

一个基于 Vue 3 + TypeScript 的现代化企业级UI组件库，提供了一系列精美、易用、功能丰富的前端组件，帮助开发者快速构建高质量的Web应用程序。

## ✨ 特性

- **Vue 3 Composition API**：基于最新的Vue 3 Composition API开发，充分发挥Vue 3的优势
- **TypeScript类型安全**：完整的TypeScript类型定义，提供出色的开发体验和类型检查
- **主题定制**：基于CSS变量实现灵活的主题定制能力
- **响应式设计**：适配多种屏幕尺寸，提供一致的用户体验
- **无障碍支持**：遵循WAI-ARIA规范，支持键盘导航
- **详尽文档**：每个组件都配有完整的使用示例和API文档

## 🛠 技术栈

- **Vue 3.3+** - 渐进式JavaScript框架
- **TypeScript 5.0+** - JavaScript的超集，提供类型检查
- **Vite 5.0+** - 下一代前端构建工具
- **CSS Variables** - 原生CSS变量，实现主题定制

## 📦 已包含组件

| 组件 | 说明 | 文档 |
|------|------|------|
| Button | 按钮组件，支持多种类型、尺寸和状态 | [查看详情](#button-按钮) |
| Alert | 警告提示组件，支持多种主题和关闭操作 | [查看详情](#alert-警告提示) |
| Message | 消息提示组件，支持多种全局调用方式 | [查看详情](#message-消息提示) |
| Collapse | 折叠面板组件，支持手风琴模式 | [查看详情](#collapse-折叠面板) |
| Dropdown | 下拉菜单组件，支持多种触发方式 | [查看详情](#dropdown-下拉菜单) |
| Input | 输入框组件，支持清除、图标等功能 | [查看详情](#input-输入框) |

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- pnpm >= 8.0.0（推荐）或 npm >= 9.0.0

### 安装

```bash
# 克隆项目
git clone https://github.com/your-username/vk-components.git

# 进入项目目录
cd vk-components

# 安装依赖
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

打开浏览器访问 http://localhost:5173 即可查看组件库文档和示例。

### 构建生产版本

```bash
pnpm build
```

## 📚 组件文档

### Button 按钮

基础用法：

```vue
<template>
  <Button type="primary">主要按钮</Button>
  <Button type="success">成功按钮</Button>
  <Button type="danger">危险按钮</Button>
  <Button type="warning">警告按钮</Button>
  <Button type="info">信息按钮</Button>
</template>

<script setup lang="ts">
import Button from './components/Button/Button.vue'
</script>
```

**支持属性：**

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| type | string | default | 按钮类型：default / primary / success / danger / warning / info |
| size | string | default | 按钮尺寸：large / default / small |
| disabled | boolean | false | 是否禁用 |
| plain | boolean | false | 是否为朴素按钮 |
| round | boolean | false | 是否为圆角按钮 |
| circle | boolean | false | 是否为圆形按钮 |
| loading | boolean | false | 是否显示加载状态 |
| native-type | string | button | 原生button类型：button / submit / reset |

### Alert 警告提示

基础用法：

```vue
<template>
  <Alert type="success">成功提示</Alert>
  <Alert type="warning">警告提示</Alert>
  <Alert type="danger">错误提示</Alert>
  <Alert type="info">信息提示</Alert>
</template>

<script setup lang="ts">
import Alert from './components/Alert/Alert.vue'
</script>
```

**支持属性：**

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| type | string | info | 警告类型：success / warning / danger / info |
| title | string | - | 标题文字 |
| description | string | - | 描述文字 |
| closable | boolean | true | 是否可关闭 |
| show-icon | boolean | false | 是否显示图标 |

### Message 消息提示

全局调用方式：

```vue
<script setup lang="ts">
import MessageService from './components/Message/message'

// 成功消息
MessageService.success('这是一条成功消息')

// 警告消息
MessageService.warning('这是一条警告消息')

// 错误消息
MessageService.error('这是一条错误消息')

// 信息消息
MessageService.info('这是一条信息消息')

// 自定义配置
MessageService.success({
  message: '自定义消息',
  duration: 5000,
  showClose: true
})

// 关闭所有消息
MessageService.closeAll()
</script>
```

**配置选项：**

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| message | string | - | 消息内容 |
| type | string | info | 消息类型：success / warning / error / info |
| duration | number | 3000 | 显示时长（毫秒），0表示不自动关闭 |
| showClose | boolean | false | 是否显示关闭按钮 |

### Collapse 折叠面板

基础用法：

```vue
<template>
  <Collapse v-model="activeNames">
    <CollapseItem title="面板 1" name="1">
      <div>这是面板 1 的内容</div>
    </CollapseItem>
    <CollapseItem title="面板 2" name="2">
      <div>这是面板 2 的内容</div>
    </CollapseItem>
    <CollapseItem title="面板 3" name="3">
      <div>这是面板 3 的内容</div>
    </CollapseItem>
  </Collapse>
</template>

<script setup lang="ts">
import Collapse from './components/Collapse/Collapse.vue'
import CollapseItem from './components/Collapse/CollapseItem.vue'
import { ref } from 'vue'

const activeNames = ref(['1'])
</script>
```

**Collapse 属性：**

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| modelValue / v-model | string / string[] | - | 当前激活的面板 |
| accordion | boolean | false | 是否为手风琴模式 |

**CollapseItem 属性：**

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| title | string | - | 面板标题 |
| name | string | - | 面板唯一标识 |
| disabled | boolean | false | 是否禁用 |

### Dropdown 下拉菜单

基础用法：

```vue
<template>
  <Dropdown @click="handleCommand">
    <Button type="primary">下拉菜单</Button>
    <template #dropdown>
      <DropdownItem command="option1">选项 1</DropdownItem>
      <DropdownItem command="option2">选项 2</DropdownItem>
      <DropdownItem command="option3">选项 3</DropdownItem>
      <DropdownItem command="option4" disabled>禁用选项</DropdownItem>
      <DropdownItem command="option5" divided>分割线选项</DropdownItem>
    </template>
  </Dropdown>
</template>

<script setup lang="ts">
import Dropdown from './components/Dropdown/Dropdown.vue'
import DropdownItem from './components/Dropdown/DropdownItem.vue'
import Button from './components/Button/Button.vue'

const handleCommand = (command: any) => {
  console.log('选中选项:', command)
}
</script>
```

**Dropdown 属性：**

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| trigger | string | click | 触发方式：click / hover |
| placement | string | bottom |菜单位置：top / top-start / top-end / bottom / bottom-start / bottom-end |
| disabled | boolean | false | 是否禁用 |

**DropdownItem 属性：**

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| command | any | - | 点击时触发的命令 |
| disabled | boolean | false | 是否禁用 |
| divided | boolean | false | 是否显示分割线 |

### Input 输入框

基础用法：

```vue
<template>
  <Input v-model="inputValue" placeholder="请输入内容" />
</template>

<script setup lang="ts">
import Input from './components/Input/Input.vue'
import { ref } from 'vue'

const inputValue = ref('')
</script>
```

**支持属性：**

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| modelValue / v-model | string | - | 绑定值 |
| type | string | text | 输入框类型 |
| placeholder | string | - | 占位符 |
| disabled | boolean | false | 是否禁用 |
| size | string | default | 尺寸：large / default / small |
| clearable | boolean | false | 是否可清除 |
| prefix-icon | string | - | 前缀图标 |
| suffix-icon | string | - | 后缀图标 |
| maxlength | number | - | 最大输入长度 |
| show-word-limit | boolean | false | 是否显示字数统计 |

## 📁 项目结构

```
vk-components/
├── src/
│   ├── components/
│   │   ├── Alert/          # 警告提示组件
│   │   ├── Button/         # 按钮组件
│   │   ├── CodeBlock/      # 代码展示组件
│   │   ├── Collapse/      # 折叠面板组件
│   │   ├── Dropdown/       # 下拉菜单组件
│   │   ├── Input/          # 输入框组件
│   │   ├── Message/        # 消息提示组件
│   │   └── SourceCodeButton/ # 源码展示按钮组件
│   ├── App.vue             # 主应用组件
│   └── main.ts             # 应用入口
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建Pull Request

## 📄 许可证

本项目基于 MIT 许可证开源，详情请参阅 [LICENSE](LICENSE) 文件。

---

如果你觉得这个项目对你有帮助，请给我一个 ⭐️！
