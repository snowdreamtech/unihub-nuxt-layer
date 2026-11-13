# UniHub Nuxt Layer

[![CI Pipeline](https://img.shields.io/github/actions/workflow/status/snowdreamtech/unihub-nuxt-layer/ci.yml?branch=main&label=CI%20Pipeline)](https://github.com/snowdreamtech/unihub-nuxt-layer/actions/workflows/ci.yml)
[![CD Pipeline](https://img.shields.io/github/actions/workflow/status/snowdreamtech/unihub-nuxt-layer/cd.yml?branch=main&label=CD%20Pipeline)](https://github.com/snowdreamtech/unihub-nuxt-layer/actions/workflows/cd.yml)
[![Multi-OS Verified](https://img.shields.io/badge/Verified-Linux%20%7C%20macOS%20%7C%20Windows-blue)](https://github.com/snowdreamtech/unihub-nuxt-layer/actions/workflows/ci.yml)
[![UniRTM Quality Guard](https://img.shields.io/badge/Quality%20Guard-UniRTM%20Native-blue)](https://github.com/snowdreamtech/UniRTM)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/license/MIT)

[English](README.md) | [简体中文](README_zh-CN.md)

`@snowdreamtech/unihub-nuxt-layer` is the foundational Nuxt 3 Layer for the [UniHub](https://github.com/snowdreamtech/UniHub) ecosystem. It provides unified design tokens, host desktop bridges, responsive application containers, and dark mode synchronization for all UniHub applications.

---

## 🌟 Key Features

- **Nuxt 3 Layer Architecture**: Eliminates boilerplate code and copies. Applications inherit standard configurations, styling, and host interfaces with a single `extends` declaration.
- **Unified Design Tokens**: Out-of-the-box CSS design variables (`assets/css/unihub.css`) matching UniHub host aesthetics, complete with slim desktop scrollbars and canvas palettes.
- **UniHub Host Desktop Bridge (`useUniHub()`)**:
  - **Window Controls**: Window title management, minimize, maximize, and close window triggers.
  - **Desktop Notifications**: Seamless toast routing to the UniHub parent desktop environment with local fallback.
  - **Storage Synchronization**: Namespaced (`unihub:<key>`) local storage and host IPC synchronization.
  - **Dark Mode Auto-Sync**: Bidirectional color scheme synchronization between the UniHub desktop host and guest applications.
- **Application Shell Container (`<UniHubAppShell>`)**: Universal container supporting header/footer slots, dark mode transitions, and Nuxt UI notification integration.
- **Zero-Node.js Distribution Default**: Configured with `ssr: false` client SPA and static generation support for lightweight deployment across UniHub microkernels.
- **Interactive Playground**: Built-in `playground/` sandbox environment for local testing and component verification.

---

## 🏗️ Architecture

```mermaid
graph TD
    subgraph "UniHub Host Desktop"
        Host["UniHub Window Manager / Host Page"]
    end

    subgraph "UniHub Nuxt Layer (@snowdreamtech/unihub-nuxt-layer)"
        Tokens["Design Tokens (unihub.css)"]
        Bridge["useUniHub() Bridge Composable"]
        Shell["<UniHubAppShell> Container"]
        Config["Layer nuxt.config.ts (SSR: false, Nuxt UI)"]
    end

    subgraph "Downstream Ecosystem Applications"
        App1["UniShop / UniDrive / UniBlog (extends layer)"]
        Playground["Built-in Playground (playground/app.vue)"]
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

## 📦 Installation & Usage

### 1. Extend in Your Nuxt 3 Application

In your application's `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  extends: [
    '@snowdreamtech/unihub-nuxt-layer'
  ]
})
```

Or for local monorepos / sibling directories:

```ts
export default defineNuxtConfig({
  extends: [
    '../unihub-nuxt-layer'
  ]
})
```

### 2. Wrap Pages with `<UniHubAppShell>`

```vue
<template>
  <UniHubAppShell>
    <div class="space-y-4">
      <h1 class="text-xl font-bold">My UniHub App</h1>
      <UButton @click="sendNotification">Notify Desktop</UButton>
    </div>
  </UniHubAppShell>
</template>

<script setup lang="ts">
const { notify, window: win } = useUniHub()

function sendNotification() {
  notify.show({
    title: 'Hello',
    message: 'Operation succeeded in UniHub!',
    type: 'success'
  })
}
</script>
```

---

## 🛠️ Development & Playground

This repository contains a fully configured playground to run and test layer features locally:

```bash
# 1. Install dependencies
npm install

# 2. Launch interactive playground development server
npm run dev

# 3. Build or statically generate playground
npm run generate
```

### Quality Guard & UniRTM Tasks

All formatting, linting, and quality checks are enforced via [UniRTM](https://github.com/snowdreamtech/UniRTM):

```bash
# Format codebase
unirtm run fix

# Run comprehensive quality checks
unirtm run verify
```

---

## 📄 License

This project is licensed under the **MIT License**.
Copyright (c) 2026-present [SnowdreamTech Inc.](https://github.com/snowdreamtech)
See the [LICENSE](./LICENSE) file for details.
