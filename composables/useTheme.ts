// Copyright (c) 2026 SnowdreamTech. All rights reserved.
// Licensed under the MIT License. See LICENSE file in the project root for full license information.

import { ref, computed } from "vue";

export type AppTheme = "dark" | "light" | "system";

const STORAGE_KEY = "unihub_theme_cache";

function getSystemPreferredTheme(): "dark" | "light" {
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return "dark";
}

function resolveEffectiveTheme(themeName: string): "dark" | "light" {
  if (themeName === "system") {
    return getSystemPreferredTheme();
  }
  return themeName === "light" ? "light" : "dark";
}

function getInitialTheme(): AppTheme {
  if (typeof window === "undefined") return "system";
  try {
    const cached = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("unirtm_theme_cache");
    if (cached === "light" || cached === "dark" || cached === "system") {
      return cached as AppTheme;
    }
  } catch {
    // localStorage may be unavailable
  }
  return "system";
}

const currentTheme = ref<AppTheme>(getInitialTheme());
const effectiveTheme = computed<"dark" | "light">(() => resolveEffectiveTheme(currentTheme.value));
const isDarkTheme = computed(() => effectiveTheme.value === "dark");

function updateDomTheme(applied: "dark" | "light") {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", applied);
    if (applied === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }
}

// Global listener for OS system theme changes
if (typeof window !== "undefined" && window.matchMedia) {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener("change", () => {
    if (currentTheme.value === "system") {
      updateDomTheme(resolveEffectiveTheme("system"));
    }
  });
}

// Initial sync on client
if (typeof window !== "undefined") {
  updateDomTheme(resolveEffectiveTheme(currentTheme.value));
}

export function useTheme() {
  function setTheme(theme: AppTheme) {
    currentTheme.value = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore
    }
    updateDomTheme(resolveEffectiveTheme(theme));
  }

  function toggleTheme() {
    setTheme(effectiveTheme.value === "dark" ? "light" : "dark");
  }

  return {
    currentTheme,
    effectiveTheme,
    isDarkTheme,
    setTheme,
    toggleTheme,
  };
}
