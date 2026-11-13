# UniHub Nuxt Layer

[![CI Pipeline](https://img.shields.io/github/actions/workflow/status/snowdreamtech/unihub-nuxt-layer/ci.yml?branch=main&label=CI%20Pipeline)](https://github.com/snowdreamtech/unihub-nuxt-layer/actions/workflows/ci.yml)
[![CD Pipeline](https://img.shields.io/github/actions/workflow/status/snowdreamtech/unihub-nuxt-layer/cd.yml?branch=main&label=CD%20Pipeline)](https://github.com/snowdreamtech/unihub-nuxt-layer/actions/workflows/cd.yml)
[![Multi-OS Verified](https://img.shields.io/badge/Verified-Linux%20%7C%20macOS%20%7C%20Windows-blue)](https://github.com/snowdreamtech/unihub-nuxt-layer/actions/workflows/ci.yml)
[![UniRTM Quality Guard](https://img.shields.io/badge/Quality%20Guard-UniRTM%20Native-blue)](https://github.com/snowdreamtech/UniRTM)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/license/MIT)

[English](README.md) | [简体中文](README_zh-CN.md)

`@snowdreamtech/unihub-nuxt-layer` 是 [UniHub](https://github.com/snowdreamtech/UniHub) 生态体系官方基础 Nuxt 3 Layer（层级共享层）。它为所有 UniHub 生态应用提供统一的设计规范 Token、宿主桌面通信 Bridge、响应式应用容器以及深色模式联动同步机制。

---

## 🌟 核心特性

- **Nuxt 3 Layer 架构规范**：告别重复样板代码与脆弱拷贝，下游应用仅需一行 `extends` 即可继承标准化配置、统一样式和宿主接口。
- **统一设计规范 Token**：开箱即用 CSS 设计变量（`assets/css/unihub.css`），原生契合 UniHub 宿主视觉标准，内置纤细桌面端滚动条与自适应画板调色板。
- **UniHub 宿主桌面桥接 (`useUniHub()`)**：
  - **窗口控制**：动态设置窗口标题、最小化、最大化和关闭窗口。
  - **桌面通知**：无缝将应用内 Toast 消息转发至 UniHub 宿主桌面通知中心，并具备本地降级提示。
  - **存储隔离与同步**：命名空间隔离（`unihub:<key>`）本地存储，并向宿主分发 IPC 状态同步。
  - **深色模式自动联动**：双向监听并同步 UniHub 宿主桌面环境的 Light/Dark 主题切换。
- **全局应用容器组件 (`<UniHubAppShell>`)**：通用基础容器，包含标准 header/footer 插槽、自适应暗色过渡及 Nuxt UI 通知挂载点。
- **默认轻量客户端分发**：预设 `ssr: false` 纯客户端 SPA 模式与静态导出构建，便于在 UniHub 微内核上实现轻量化部署与极低内存占用。
- **内置交互式 Playground**：自带 `playground/` 沙箱开发环境，支持层组件与 Bridge 接口的本地独立验证与交互测试。

---

## 🏗️ 架构概览

```mermaid
graph TD
    subgraph "UniHub 宿主桌面环境"
        Host["UniHub 窗口管理器 / 宿主页面"]
    end

    subgraph "UniHub Nuxt Layer (@snowdreamtech/unihub-nuxt-layer)"
        Tokens["设计 Token (unihub.css)"]
        Bridge["useUniHub() 通信 Composable"]
        Shell["<UniHubAppShell> 容器组件"]
        Config["Layer nuxt.config.ts (SSR: false, Nuxt UI)"]
    end

    subgraph "下游生态应用"
        App1["UniShop / UniDrive / UniBlog (extends layer)"]
        Playground["内置 Playground (playground/app.vue)"]
    end

    App1 -->|extends| Config
    Playground -->|extends| Config
    App1 -->|uses| Shell
    App1 -->|uses| Bridge
    Playground -->|uses| Shell
    Playground -->|uses| Bridge
    Bridge <-->|postMessage (unihub:*)| Host
```

---

## 📦 安装与使用

### 1. 在 Nuxt 3 应用中引入 Layer

在您应用的 `nuxt.config.ts` 中添加：

```ts
export default defineNuxtConfig({
  extends: [
    '@snowdreamtech/unihub-nuxt-layer'
  ]
})
```

或者在本地同级开发模式下：

```ts
export default defineNuxtConfig({
  extends: [
    '../unihub-nuxt-layer'
  ]
})
```

### 2. 使用 `<UniHubAppShell>` 包裹页面

```vue
<template>
  <UniHubAppShell>
    <div class="space-y-4">
      <h1 class="text-xl font-bold">我的 UniHub 应用</h1>
      <UButton @click="sendNotification">发送桌面通知</UButton>
    </div>
  </UniHubAppShell>
</template>

<script setup lang="ts">
const { notify, window: win } = useUniHub()

function sendNotification() {
  notify.show({
    title: '提示',
    message: '操作已在 UniHub 中顺利完成！',
    type: 'success'
  })
}
</script>
```

---

## 🛠️ 本地开发与 Playground

本仓库内置了完整的 Playground 沙箱环境，支持本地快速调试与热重载：

```bash
# 1. 安装依赖
npm install

# 2. 启动 Playground 沙箱测试服务
npm run dev

# 3. 静态构建验证
npm run generate
```

### 代码规范与 UniRTM 任务

本项目使用 [UniRTM](https://github.com/snowdreamtech/UniRTM) 进行全局工具链管理与质量门禁检查：

```bash
# 自动修复格式与 Lint
unirtm run fix

# 执行完整质量与安全审计
unirtm run verify
```

---

## 📄 开源许可证

本项目基于 **MIT License** 开源。
版权所有 (c) 2026-至今 [SnowdreamTech Inc.](https://github.com/snowdreamtech)。
详情请参阅 [LICENSE](./LICENSE) 文件。
