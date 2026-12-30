// ─── Centralized Motion Config ────────────────────────────────────────────────
// Uniform calm easing and duration (0.25–0.35s, zero bounce) across all routes.

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  fast: 0.25,
  base: 0.3,
  slow: 0.35,
} as const;

export const pageTransition = (reduced: boolean | null) => ({
  initial: reduced ? { opacity: 1 } : { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: reduced ? { opacity: 1 } : { opacity: 0, y: -6 },
  transition: {
    duration: reduced ? 0.01 : MOTION_DURATION.fast,
    ease: MOTION_EASE,
  },
});

export const sectionReveal = (reduced: boolean | null, delay = 0) => ({
  initial: reduced ? { opacity: 1 } : { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: reduced ? 0.01 : MOTION_DURATION.base,
    delay: reduced ? 0 : delay,
    ease: MOTION_EASE,
  },
});
