
import {debugLevel} from "../config.ts"
import type { DebugLevels } from "../types.ts";

export function logger(level: DebugLevels, ...args: any[]) {
  if (level.value <= debugLevel.value) {
    console.log(`[EAPI][${level.text}]`, ...args);
  }
}

