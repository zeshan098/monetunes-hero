import { useReducedMotion } from 'framer-motion';
import { useSyncExternalStore } from 'react';

const subscribeNever = () => () => {};

/**
 * False on the server and during hydration, so prerendered markup and the first client
 * render match; true afterwards unless the visitor prefers reduced motion.
 */
export function useMotionAllowed(): boolean {
  const hydrated = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
  const prefersReducedMotion = useReducedMotion();
  return hydrated && !prefersReducedMotion;
}
