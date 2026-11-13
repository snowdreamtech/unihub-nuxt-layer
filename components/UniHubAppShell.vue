<template>
  <div
    class="min-h-screen bg-[var(--unihub-bg-canvas)] text-[var(--unihub-text-main)] transition-colors duration-200 flex flex-col justify-between"
  >
    <main class="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6">
      <slot />
    </main>
    <footer
      v-if="$slots.footer"
      class="border-t border-[var(--unihub-border)] p-4 text-center text-xs text-[var(--unihub-text-muted)]"
    >
      <slot name="footer" />
    </footer>
    <UNotifications />
  </div>
</template>

<script setup lang="ts">
// UniHubAppShell automatically serves as the unified base container across all UniHub applications
</script>
