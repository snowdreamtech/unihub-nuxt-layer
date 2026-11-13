import { onMounted, onUnmounted, ref } from "vue";

export interface UniHubToastOptions {
  title?: string;
  message: string;
  type?: "info" | "success" | "warning" | "error";
}

/**
 * useUniHub provides unified integration with the UniHub host environment.
 * Supports window management, desktop notifications, storage IPC, and dark mode synchronization.
 */
export function useUniHub() {
  const isInsideUniHub = ref(false);
  const isDark = ref(false);

  function postToHost(type: string, payload: any = {}) {
    if (typeof window !== "undefined" && window.parent && window.parent !== window) {
      window.parent.postMessage({ type: `unihub:${type}`, payload }, "*");
    }
  }

  function handleMessage(event: MessageEvent) {
    if (!event.data || typeof event.data !== "object") return;

    // Handle theme synchronization from UniHub host
    if (event.data.type === "unihub:theme") {
      const mode = event.data.payload?.mode;
      if (mode === "dark") {
        document.documentElement.classList.add("dark");
        isDark.value = true;
      } else if (mode === "light") {
        document.documentElement.classList.remove("dark");
        isDark.value = false;
      }
    }
  }

  onMounted(() => {
    if (typeof window !== "undefined") {
      isInsideUniHub.value = window.parent !== window;
      window.addEventListener("message", handleMessage);

      // Initial handshake with host
      postToHost("ready", { timestamp: Date.now() });
    }
  });

  onUnmounted(() => {
    if (typeof window !== "undefined") {
      window.removeEventListener("message", handleMessage);
    }
  });

  const windowControls = {
    setTitle(title: string) {
      if (typeof document !== "undefined") {
        document.title = title;
      }
      postToHost("window:title", { title });
    },
    close() {
      postToHost("window:close");
    },
    minimize() {
      postToHost("window:minimize");
    },
    maximize() {
      postToHost("window:maximize");
    },
  };

  const notify = {
    show(options: UniHubToastOptions | string) {
      const opts = typeof options === "string" ? { message: options } : options;
      postToHost("notify", opts);
    },
  };

  const storage = {
    async get<T>(key: string, defaultValue: T | null = null): Promise<T | null> {
      try {
        const item = localStorage.getItem(`unihub:${key}`);
        return item ? JSON.parse(item) : defaultValue;
      } catch {
        return defaultValue;
      }
    },
    async set<T>(key: string, value: T): Promise<void> {
      try {
        localStorage.setItem(`unihub:${key}`, JSON.stringify(value));
        postToHost("storage:sync", { key, value });
      } catch (err) {
        console.error("Failed to save to storage:", err);
      }
    },
    async remove(key: string): Promise<void> {
      localStorage.removeItem(`unihub:${key}`);
      postToHost("storage:remove", { key });
    },
  };

  return {
    isInsideUniHub,
    isDark,
    window: windowControls,
    notify,
    storage,
  };
}
