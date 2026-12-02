import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-driven 3D Dive-In container:
 * Continuously tracks element entrance progress via rAF + scroll and drives
 * smooth 3D Z-space dive from translateZ(-120px) scale(0.92) rotateX(6deg)
 * into translateZ(0px) scale(1) rotateX(0deg) as the visitor dives into the arena.
 */
export default function ScrollDive3D({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [diveStyle, setDiveStyle] = useState({
    opacity: 0,
    transform: 'perspective(1400px) translateZ(-120px) scale(0.92) rotateX(6deg)',
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDiveStyle({
        opacity: 1,
        transform: 'none',
      });
      return;
    }

    let rafId = null;

    const updateDive = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Progress 0 when element top enters bottom of viewport (105% vh),
      // reaching 1 cleanly by the time top reaches 68% vh (or already above).
      const startY = vh * 1.04;
      const endY = vh * 0.68;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      const progress = Math.max(0, Math.min(1, raw));

      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);

      const tz = -120 * (1 - eased);
      const scale = 0.92 + 0.08 * eased;
      const rx = 6 * (1 - eased);
      const opacity = 0.15 + 0.85 * eased;

      setDiveStyle({
        opacity: Number(opacity.toFixed(3)),
        transform: `perspective(1400px) translateZ(${tz.toFixed(1)}px) scale(${scale.toFixed(
          4
        )}) rotateX(${rx.toFixed(2)}deg)`,
      });
    };

    const scheduleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDive);
    };

    updateDive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-dive-3d ${className}`}
      style={{
        ...diveStyle,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
