import { useCallback, useState } from 'react';
import type { PointerEvent } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TiltGlowState {
  rotateX: number;
  rotateY: number;
  glowX: number;
  glowY: number;
  isHovered: boolean;
}

const INITIAL_STATE: TiltGlowState = {
  rotateX: 0,
  rotateY: 0,
  glowX: 50,
  glowY: 50,
  isHovered: false,
};

/**
 * Provides subtle 3D tilt and cursor-tracking glow coordinates.
 * Automatically disables motion when prefers-reduced-motion is enabled or on coarse pointers.
 */
export function useTiltGlow(maxTiltDeg = 4.5) {
  const shouldReduceMotion = useReducedMotion();
  const [state, setState] = useState<TiltGlowState>(INITIAL_STATE);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (shouldReduceMotion || event.pointerType === 'touch') return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;

      const rotateY = (relX - 0.5) * maxTiltDeg * 2;
      const rotateX = (0.5 - relY) * maxTiltDeg * 2;

      setState({
        rotateX,
        rotateY,
        glowX: Math.round(relX * 100),
        glowY: Math.round(relY * 100),
        isHovered: true,
      });
    },
    [maxTiltDeg, shouldReduceMotion],
  );

  const handlePointerLeave = useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  return {
    ...state,
    disabled: Boolean(shouldReduceMotion),
    handlers: {
      onPointerMove: handlePointerMove,
      onPointerLeave: handlePointerLeave,
    },
  };
}
