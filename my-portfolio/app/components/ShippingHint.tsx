"use client";

import { createContext, useContext, useMemo, useRef, useState } from "react";
import { useSoundOn } from "./useSoundOn";

type HintPress = (fromKeyboard: boolean) => void;

type HintControls = {
  arm: () => void;
  markHeard: () => void;
  setPress: (press: HintPress | null) => void;
};

type HintState = { armed: boolean; heard: boolean; press: HintPress };

const NO_CONTROLS: HintControls = { arm: () => {}, markHeard: () => {}, setPress: () => {} };

const ControlsContext = createContext<HintControls>(NO_CONTROLS);
const StateContext = createContext<HintState | null>(null);

export const useShippingHint = () => useContext(ControlsContext);

// Links the hint in the section heading to the board below it.
export function ShippingHintProvider({ children }: { children: React.ReactNode }) {
  const [armed, setArmed] = useState(false);
  const [heard, setHeard] = useState(false);
  const pressRef = useRef<HintPress | null>(null);

  const controls = useMemo<HintControls>(
    () => ({
      arm: () => setArmed(true),
      markHeard: () => setHeard(true),
      setPress: (press) => {
        pressRef.current = press;
      },
    }),
    [],
  );
  const state = useMemo<HintState>(
    () => ({ armed, heard, press: (fromKeyboard) => pressRef.current?.(fromKeyboard) }),
    [armed, heard],
  );

  return (
    <ControlsContext.Provider value={controls}>
      <StateContext.Provider value={state}>{children}</StateContext.Provider>
    </ControlsContext.Provider>
  );
}

export function ShippingHint() {
  const hint = useContext(StateContext);
  const soundOn = useSoundOn();
  if (!hint) return null;

  const visible = hint.armed && !hint.heard && soundOn;

  return (
    <button
      type="button"
      data-own-sound
      onClick={(event) => hint.press(event.detail === 0)}
      className={`-my-[13px] whitespace-nowrap py-[13px] text-[13px] text-mute underline-offset-4 transition-[opacity,visibility] duration-300 hover:text-ink hover:underline motion-reduce:invisible ${
        visible ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <span className="[@media(hover:none)]:hidden">psst, click for sounds</span>
      <span className="hidden [@media(hover:none)]:inline">psst, tap for sounds</span>
    </button>
  );
}
