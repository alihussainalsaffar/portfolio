"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Two-layer cursor follower: a large ambient glow that drifts behind
 * the pointer and a crisp ring that snaps to it, expanding over
 * interactive elements. Disabled for touch devices and reduced motion.
 */
export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const glowX = useSpring(mx, { stiffness: 48, damping: 16, mass: 0.6 });
  const glowY = useSpring(my, { stiffness: 48, damping: 16, mass: 0.6 });
  const ringX = useSpring(mx, { stiffness: 480, damping: 34, mass: 0.35 });
  const ringY = useSpring(my, { stiffness: 480, damping: 34, mass: 0.35 });

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarse || reduce) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      setHovering(!!target?.closest?.("a, button, [data-cursor]"));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [mx, my]);

  if (!enabled) return null;

  return (
    <>
      {/* Ambient glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[3] hidden lg:block"
        style={{ x: glowX, y: glowY }}
        transformTemplate={(_, t) => `translate(-50%, -50%) ${t}`}
      >
        <div
          className="h-[560px] w-[560px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(77,159,255,0.065) 0%, rgba(160,107,255,0.04) 38%, transparent 68%)",
          }}
        />
      </motion.div>

      {/* Ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[95] hidden lg:block"
        style={{ x: ringX, y: ringY }}
        transformTemplate={(_, t) => `translate(-50%, -50%) ${t}`}
      >
        <motion.div
          className="rounded-full border border-white/40"
          animate={{
            width: hovering ? 44 : 24,
            height: hovering ? 44 : 24,
            opacity: hovering ? 0.9 : 0.5,
            borderColor: hovering ? "rgba(34,211,238,0.8)" : "rgba(255,255,255,0.4)",
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        />
      </motion.div>
    </>
  );
}
