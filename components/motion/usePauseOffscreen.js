'use client';

import { useEffect } from 'react';

/**
 * Pauses every CSS animation inside blocks that are off screen
 * (marquees, orbits, spinning rings, floating balls…). CSS reads data-inview.
 */
export default function usePauseOffscreen(selector = '.hero, .sec, .marquee2, .kinetic, .footer') {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const els = document.querySelectorAll(selector);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.dataset.inview = e.isIntersecting ? 'true' : 'false';
      },
      { rootMargin: '120px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [selector]);
}
