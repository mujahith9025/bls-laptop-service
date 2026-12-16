"use client";

import { useSyncExternalStore } from "react";

let cachedSupport: boolean | null = null;

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  if (cachedSupport !== null) return cachedSupport;
  try {
    const canvas = document.createElement("canvas");
    cachedSupport = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl")),
    );
    return cachedSupport;
  } catch {
    cachedSupport = false;
    return false;
  }
}

const subscribe = () => () => {};

export function useWebGLSupport(): {
  supported: boolean;
  checked: boolean;
} {
  const supported = useSyncExternalStore(
    subscribe,
    () => detectWebGLSupport(),
    () => true,
  );
  const checked = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return { supported, checked };
}
