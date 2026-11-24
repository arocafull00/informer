"use client";

import { bind, setTheme } from "cuelume";
import { useEffect } from "react";

export function SoundFeedback() {
  useEffect(() => {
    setTheme("press");
    return bind();
  }, []);

  return null;
}
