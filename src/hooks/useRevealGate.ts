"use client";

import { useEffect, useState } from "react";

/**
 * Gates entrance animations behind the loading screen.
 * Resolves immediately when the loader has already played this session.
 */
export function useRevealGate() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.revealed === "1") {
      setRevealed(true);
      return;
    }
    const onReveal = () => setRevealed(true);
    window.addEventListener("portfolio:reveal", onReveal, { once: true });
    return () => window.removeEventListener("portfolio:reveal", onReveal);
  }, []);

  return revealed;
}
