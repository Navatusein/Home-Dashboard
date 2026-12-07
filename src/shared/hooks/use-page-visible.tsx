"use client";

import {useSyncExternalStore} from "react";

const subscribe = (callback: () => void) => {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

export function usePageVisible() {
  return useSyncExternalStore(subscribe, () => document.visibilityState == "visible", () => true);
}
