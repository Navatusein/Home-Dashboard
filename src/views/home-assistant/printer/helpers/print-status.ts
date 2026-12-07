import {ColorToken} from "@/shared/constants/colors";

const PRINT_STATUS_LABELS: Record<string, string> = {
  failed: "Failed",
  finish: "Finished",
  idle: "Idle",
  init: "Initializing",
  offline: "Offline",
  pause: "Paused",
  prepare: "Preparing",
  running: "Printing",
  slicing: "Slicing",
};

const PRINT_STATUS_COLORS: Record<string, ColorToken> = {
  failed: "red",
  finish: "green",
  pause: "yellow",
  prepare: "blue",
  running: "blue",
};

const SPEED_PROFILE_COLORS: Record<string, ColorToken> = {
  silent: "blue",
  standard: "green",
  sport: "orange",
  ludicrous: "red",
};

export const ACTIVE_PRINT_STATUSES = ["prepare", "running", "pause"];

export function humanizeState(state: string): string {
  const text = state.replaceAll("_", " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function printStatusTextTransformer(state: string): string {
  return PRINT_STATUS_LABELS[state] ?? humanizeState(state);
}

export function printStatusColor(state: string): ColorToken | undefined {
  return PRINT_STATUS_COLORS[state];
}

export function speedProfileColor(state: string): ColorToken | undefined {
  return SPEED_PROFILE_COLORS[state];
}

export function humidityColor(state: string): ColorToken {
  const humidity = Number(state);
  return humidity < 40 ? "green" : humidity < 55 ? "yellow" : "red";
}
