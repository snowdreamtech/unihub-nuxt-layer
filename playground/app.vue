<template>
  <UniHubAppShell>
    <div class="space-y-6">
      <header class="flex items-center justify-between pb-4 border-b border-[var(--unihub-border)]">
        <div>
          <h1 class="text-2xl font-bold tracking-tight">UniHub Layer Playground</h1>
          <p class="text-sm text-[var(--unihub-text-muted)]">
            Interactive verification sandbox for @snowdreamtech/unihub-nuxt-layer
          </p>
        </div>
        <div class="flex items-center gap-2">
          <UBadge :color="isInsideUniHub ? 'emerald' : 'amber'" variant="subtle">
            {{ isInsideUniHub ? "UniHub Embedded" : "Standalone Window" }}
          </UBadge>
          <UButton
            :icon="colorMode.value === 'dark' ? 'i-heroicons-moon' : 'i-heroicons-sun'"
            color="gray"
            variant="ghost"
            aria-label="Theme"
            @click="toggleColorMode"
          />
        </div>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Environment & Status -->
        <UCard>
          <template #header>
            <h3 class="font-semibold text-base">Host Integration</h3>
          </template>
          <div class="space-y-3 text-sm">
            <div class="flex justify-between py-1 border-b border-[var(--unihub-border)]">
              <span class="text-[var(--unihub-text-muted)]">Environment</span>
              <span class="font-mono">{{ isInsideUniHub ? "UniHub Desktop (iframe)" : "Standalone Browser" }}</span>
            </div>
            <div class="flex justify-between py-1 border-b border-[var(--unihub-border)]">
              <span class="text-[var(--unihub-text-muted)]">Current Color Mode</span>
              <span class="font-mono capitalize">{{ colorMode.value }}</span>
            </div>
            <div class="flex justify-between py-1 border-b border-[var(--unihub-border)]">
              <span class="text-[var(--unihub-text-muted)]">UniHub Theme Sync</span>
              <span class="font-mono">{{ isDark ? "Dark Sync Active" : "Normal / Light" }}</span>
            </div>
          </div>
        </UCard>

        <!-- Window Controls -->
        <UCard>
          <template #header>
            <h3 class="font-semibold text-base">Desktop Window Bridge</h3>
          </template>
          <div class="space-y-4">
            <div class="flex gap-2">
              <UInput v-model="newTitle" placeholder="Enter new window title..." class="flex-1" />
              <UButton color="primary" @click="updateTitle">Set Title</UButton>
            </div>
            <div class="flex flex-wrap gap-2 pt-2">
              <UButton size="xs" color="gray" variant="soft" @click="win.minimize()">Minimize</UButton>
              <UButton size="xs" color="gray" variant="soft" @click="win.maximize()">Maximize</UButton>
              <UButton size="xs" color="red" variant="soft" @click="win.close()">Close Window</UButton>
            </div>
          </div>
        </UCard>

        <!-- Toast Notifications -->
        <UCard>
          <template #header>
            <h3 class="font-semibold text-base">Notification Bridge</h3>
          </template>
          <div class="space-y-4">
            <div class="flex gap-2">
              <UInput v-model="toastMessage" placeholder="Toast message content..." class="flex-1" />
              <UButton color="primary" @click="triggerToast">Send Toast</UButton>
            </div>
            <p class="text-xs text-[var(--unihub-text-muted)]">
              Dispatches toast notification to UniHub parent window and falls back to local Nuxt UI notifications.
            </p>
          </div>
        </UCard>

        <!-- Storage Bridge -->
        <UCard>
          <template #header>
            <h3 class="font-semibold text-base">Isolated Storage IPC</h3>
          </template>
          <div class="space-y-4">
            <div class="flex gap-2">
              <UInput v-model="storageKey" placeholder="Key" class="w-1/3" />
              <UInput v-model="storageVal" placeholder="Value" class="flex-1" />
              <UButton color="primary" @click="saveStorage">Save</UButton>
            </div>
            <div class="flex items-center justify-between text-xs bg-[var(--unihub-bg-subtle)] p-2 rounded">
              <span class="text-[var(--unihub-text-muted)]">Stored: {{ storageKey }}</span>
              <span class="font-mono font-medium">{{ retrievedValue ?? "(empty)" }}</span>
            </div>
          </div>
        </UCard>
      </div>
    </div>

    <template #footer>
      <div class="flex justify-between items-center text-xs">
        <span>@snowdreamtech/unihub-nuxt-layer</span>
        <span>UniHub Ecosystem Foundation</span>
      </div>
    </template>
  </UniHubAppShell>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";

const colorMode = useColorMode();
const toast = useToast();
const { isInsideUniHub, isDark, window: win, notify, storage } = useUniHub();

const newTitle = ref("My UniHub App");
const toastMessage = ref("Hello from UniHub Layer!");
const storageKey = ref("user_preference");
const storageVal = ref("demo_value_123");
const retrievedValue = ref<string | null>(null);

function toggleColorMode() {
  colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
}

function updateTitle() {
  if (newTitle.value) {
    win.setTitle(newTitle.value);
    toast.add({ title: "Title Updated", description: newTitle.value, color: "emerald" });
  }
}

function triggerToast() {
  notify.show({
    title: "UniHub Notification",
    message: toastMessage.value,
    type: "success",
  });
  toast.add({
    title: "UniHub Notification",
    description: toastMessage.value,
    color: "emerald",
  });
}

async function saveStorage() {
  if (storageKey.value) {
    await storage.set(storageKey.value, storageVal.value);
    retrievedValue.value = await storage.get<string>(storageKey.value);
    toast.add({ title: "Storage Synced", description: `${storageKey.value} = ${storageVal.value}`, color: "emerald" });
  }
}

onMounted(async () => {
  retrievedValue.value = await storage.get<string>(storageKey.value);
});
</script>
