'use client';

import { useEffect } from 'react';

// Keep all text visible before hydration and if animation support is unavailable.
export function Motion() {
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup: (() => void) | undefined;
    let dead = false,
      revision = 0;
    async function connect() {
      const current = ++revision;
      cleanup?.();
      cleanup = undefined;
      if (media.matches || dead) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (dead || media.matches || current !== revision) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        for (const item of document.querySelectorAll('.reveal')) {
          gsap.fromTo(
            item,
            { y: 21 },
            {
              y: 0,
              ease: 'power2.out',
              duration: 0.68,
              scrollTrigger: { trigger: item, start: 'top 94%', once: true },
            },
          );
        }
      });
      cleanup = () => context.revert();
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void connect();
          media.addEventListener('change', connect);
        }
      },
      { rootMargin: '330px' },
    );
    const trigger = document.getElementById('about');
    if (trigger) observer.observe(trigger);
    return () => {
      dead = true;
      observer.disconnect();
      media.removeEventListener('change', connect);
      cleanup?.();
    };
  }, []);
  return null;
}
