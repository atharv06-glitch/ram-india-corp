import { useEffect } from 'react';

// Starting state for each data-anim value; elements animate from this to their normal style.
const FROM = {
  up: { opacity: 0, translate: '0 22px' },
  left: { opacity: 0, translate: '-22px 0' },
  right: { opacity: 0, translate: '22px 0' },
  zoom: { opacity: 0, scale: '0.97' },
  fade: { opacity: 0 },
  // Images: uncovered from the bottom edge upwards.
  reveal: { clipPath: 'inset(100% 0 0 0)' },
  // Headings: uncovered from the top down while rising slightly.
  heading: { opacity: 0, clipPath: 'inset(0 0 100% 0)', translate: '0 18px' },
  // Short rules that draw in from the left.
  line: { scale: '0 1' },
};

// clip-path cannot animate towards "none", so these need an explicit end state.
const CLIPPED = ['reveal', 'heading'];

/**
 * Animates every [data-anim] element once, the first time it scrolls into view.
 * Elements that arrive together are staggered. Without JavaScript, or with
 * reduced motion turned on, everything is simply visible.
 */
export function useScrollAnimations() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            observer.unobserve(target);
            target.style.opacity = '';
            const kind = target.dataset.anim;
            const frames = [{ ...FROM[kind], offset: 0 }];
            if (CLIPPED.includes(kind)) frames.push({ clipPath: 'inset(0 0 0 0)', offset: 1 });
            target.animate(frames, {
              duration: CLIPPED.includes(kind) ? 900 : 700,
              delay: Math.min(i * 90, 450),
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'backwards',
            });
          });
      },
      { rootMargin: '0px 0px -30px 0px' }
    );

    const hidden = [...document.querySelectorAll('[data-anim]')].filter(
      // Leave what is already on screen alone, so nothing blinks on load.
      (el) => el.getBoundingClientRect().top >= window.innerHeight
    );
    hidden.forEach((el) => {
      el.style.opacity = '0';
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      hidden.forEach((el) => {
        el.style.opacity = '';
      });
    };
  }, []);
}
