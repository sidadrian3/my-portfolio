"use client";

import { useSyncExternalStore } from "react";
import { isSoundOn, subscribeSound } from "app/lib/sound";

const offOnServer = () => false;

export function useSoundOn(): boolean {
  return useSyncExternalStore(subscribeSound, isSoundOn, offOnServer);
}
