'use client';

/**
 * Shared scroll-in reveal for every element marked `data-reveal` on the page,
 * so all sections animate the same way. Optional `data-reveal-delay` (seconds)
 * staggers items that sit side by side. No-op when motion is reduced or off,
 * and content is fully visible without JavaScript.
 */
import { useGSAP } from '@gsap/react';
import { gsap, registerGsap, useMotion } from '@/lib/motion';

export default function ScrollReveal() {
  const { enabled } = useMotion();

  useGSAP(() => {
    if (!enabled) return;
    registerGsap();
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
      gsap.from(element, {
        opacity: 0,
        y: 28,
        duration: 0.5,
        ease: 'power3.out',
        delay: Number(element.dataset.revealDelay ?? 0),
        scrollTrigger: { trigger: element, start: 'top 90%', once: true },
      });
    });
  }, { dependencies: [enabled], revertOnUpdate: true });

  return null;
}
