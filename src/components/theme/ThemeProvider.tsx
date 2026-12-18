"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type StudioTheme = "light" | "dark";

const THEME_STORAGE_KEY = "bls-theme";
const THEME_CHANGE_EVENT = "bls:theme-change";

interface ThemeContextValue {
  theme: StudioTheme;
  setTheme: (next: StudioTheme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readDomTheme(): StudioTheme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): StudioTheme {
  return "light";
}

function subscribeThemeStore(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY) {
      const next: StudioTheme = e.newValue === "dark" ? "dark" : "light";
      applyThemeToDocument(next);
      callback();
    }
  };
  const onThemeEvent = () => callback();
  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_CHANGE_EVENT, onThemeEvent);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, onThemeEvent);
  };
}

function applyThemeToDocument(theme: StudioTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", theme === "dark" ? "#101827" : "#F5F3EE");
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeThemeStore,
    readDomTheme,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    // Enable scoped surface transitions after first paint so initial load never flickers
    document.documentElement.dataset.themeReady = "true";
    applyThemeToDocument(readDomTheme());
  }, []);

  const setTheme = useCallback((next: StudioTheme) => {
    applyThemeToDocument(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Safe no-op when storage is unavailable
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    const current = readDomTheme();
    setTheme(current === "dark" ? "light" : "dark");
  }, [setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useStudioTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      theme: "light" as StudioTheme,
      setTheme: () => {},
      toggleTheme: () => {},
    };
  }
  return ctx;
}
