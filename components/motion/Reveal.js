'use client';

import { useEffect, useRef } from 'react';

/**
 * Entrance on scroll. Server HTML is always visible: an element is hidden only
 * by this effect, and only while it is still below the fold.
 * variants: up | down | start | end | scale | clip | words
 */
export default function Reveal({ children, variant = 'up', delay = 0, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    el.dataset.rv = 'wait';
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.rv = 'in';
        io.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className} data-rv-kind={variant} style={{ '--rv-delay': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}
