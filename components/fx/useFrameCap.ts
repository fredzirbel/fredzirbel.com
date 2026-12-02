'use client';

import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';

/**
 * Drives an R3F canvas with frameloop="demand" at a capped frame rate.
 * frameloop="always" renders at the display refresh rate (144/240Hz), which
 * wastes GPU on slow ambient scenes and can cause audible coil whine.
 * Must be rendered inside <Canvas>.
 */
export function useFrameCap(animate: boolean, fps = 30) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (!animate) return;
    const interval = 1000 / fps;
    let last = 0;
    let raf = requestAnimationFrame(function tick(now) {
      raf = requestAnimationFrame(tick);
      const elapsed = now - last;
      if (elapsed < interval) return;
      // Keep the remainder so pacing stays even on non-multiple refresh rates.
      last = now - (elapsed % interval);
      invalidate();
    });
    return () => cancelAnimationFrame(raf);
  }, [animate, fps, invalidate]);
}
