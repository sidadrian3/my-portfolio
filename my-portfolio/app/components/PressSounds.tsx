"use client";

import { useEffect } from "react";
import { primeFlipSound } from "app/lib/flipSound";
import { playCue, primeAudio } from "app/lib/sound";

const controlFrom = (target: EventTarget | null) =>
  target instanceof Element ? target.closest("a[href], button, summary") : null;

const playsOwnSound = (control: Element) => control.hasAttribute("data-own-sound");

export function PressSounds() {
  useEffect(() => {
    let pressed: Element | null = null;

    // A mouse sounds as the button goes down. Touch waits for the click, so scrolling stays silent.
    const onPointerDown = (event: PointerEvent) => {
      pressed = null;
      // Ctrl+press opens a menu on macOS; where it opens a tab instead, the click still sounds.
      if (event.pointerType !== "mouse" || event.button !== 0 || event.ctrlKey) return;
      const control = controlFrom(event.target);
      if (!control || playsOwnSound(control)) return;
      pressed = control;
      playCue("tap");
    };

    const onClick = (event: MouseEvent) => {
      primeFlipSound();
      const control = controlFrom(event.target);
      if (!control) return;
      if (playsOwnSound(control)) return primeAudio();
      // Keyboard clicks report detail 0, so a press that was dragged off can't silence them.
      if (event.detail > 0 && control === pressed) {
        pressed = null;
        return;
      }
      playCue("tap");
    };

    // Chips are radios: one choice fires several clicks but only one change.
    const onChange = ({ target }: Event) => {
      if (target instanceof HTMLInputElement && target.type === "radio") playCue("tap");
    };

    const listeners = new AbortController();
    const options = { capture: true, signal: listeners.signal };
    document.addEventListener("pointerdown", onPointerDown, options);
    document.addEventListener("click", onClick, options);
    document.addEventListener("keydown", primeFlipSound, options);
    document.addEventListener("change", onChange, options);
    return () => listeners.abort();
  }, []);

  return null;
}
