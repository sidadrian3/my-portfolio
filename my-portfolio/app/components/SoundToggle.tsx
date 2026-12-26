"use client";

import { useEffect, useState } from "react";
import { FiVolume2, FiVolumeX } from "react-icons/fi";
import { primeFlipSound } from "app/lib/flipSound";
import { restoreSound, setSound } from "app/lib/sound";
import { IconToggle, IconTogglePlaceholder } from "./IconToggle";

export function SoundToggle() {
  const [on, setOn] = useState<boolean | null>(null);

  useEffect(() => setOn(restoreSound()), []);

  if (on === null) return <IconTogglePlaceholder />;

  const toggle = () => {
    setOn(!on);
    void setSound(!on);
    // This press is what lets the browser play the board's first flip.
    primeFlipSound();
  };

  return (
    <IconToggle
      label={on ? "Turn sounds off" : "Turn sounds on"}
      on={on}
      onIcon={FiVolume2}
      offIcon={FiVolumeX}
      onClick={toggle}
    />
  );
}
