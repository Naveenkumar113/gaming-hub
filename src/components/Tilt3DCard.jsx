import { useEffect, useRef, useState } from 'react';

/**
 * Reusable React 3D perspective tilt wrapper using requestAnimationFrame damping,
 * perspective: 1200px, preserve-3d, ±14deg cursor tilt, Z-elevation, and specular sheen.
 */
export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 14,
  elevateZ = 20,
  as: Component = 'div',
  ...rest
}) {
  const cardRef = useRef(null);
  const currentRef = useRef({ rx: 0, ry: 0, tz: 0, gx: 50, gy: 50, go: 0 });
  const targetRef = useRef({ rx: 0, ry: 0, tz: 0, gx: 50, gy: 50, go: 0 });
  const rafRef = useRef(null);
  const [renderState, setRenderState] = useState({
    rx: 0,
    ry: 0,
    tz: 0,
    gx: 50,
    gy: 50,
    go: 0,
  });

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const animateStep = () => {
    const cur = currentRef.current;
    const tgt = targetRef.current;
    const ease = 0.16;

    cur.rx += (tgt.rx - cur.rx) * ease;
    cur.ry += (tgt.ry - cur.ry) * ease;
    cur.tz += (tgt.tz - cur.tz) * ease;
    cur.gx += (tgt.gx - cur.gx) * ease;
    cur.gy += (tgt.gy - cur.gy) * ease;
    cur.go += (tgt.go - cur.go) * ease;

    setRenderState({
      rx: Number(cur.rx.toFixed(2)),
      ry: Number(cur.ry.toFixed(2)),
      tz: Number(cur.tz.toFixed(1)),
      gx: Number(cur.gx.toFixed(1)),
      gy: Number(cur.gy.toFixed(1)),
      go: Number(cur.go.toFixed(2)),
    });

    const settled =
      Math.abs(tgt.rx - cur.rx) < 0.05 &&
      Math.abs(tgt.ry - cur.ry) < 0.05 &&
      Math.abs(tgt.tz - cur.tz) < 0.1 &&
      Math.abs(tgt.go - cur.go) < 0.02;

    if (!settled) {
      rafRef.current = requestAnimationFrame(animateStep);
    } else {
      rafRef.current = null;
    }
  };

  const kickLoop = () => {
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(animateStep);
    }
  };

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));

    targetRef.current = {
      ry: (x - 0.5) * (maxTilt * 2),
      rx: (0.5 - y) * (maxTilt * 2),
      tz: elevateZ,
      gx: x * 100,
      gy: y * 100,
      go: 1,
    };
    kickLoop();
  };

  const handleMouseLeave = () => {
    targetRef.current = { rx: 0, ry: 0, tz: 0, gx: 50, gy: 50, go: 0 };
    kickLoop();
  };

  return (
    <div className="tilt-perspective-wrap">
      <Component
        ref={cardRef}
        className={`tilt-3d-card ${className}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${renderState.rx}deg) rotateY(${renderState.ry}deg) translateZ(${renderState.tz}px)`,
        }}
        {...rest}
      >
        {children}
        <div
          className="tilt-glare-layer"
          style={{
            opacity: renderState.go,
            background: `radial-gradient(460px circle at ${renderState.gx}% ${renderState.gy}%, rgba(255, 255, 255, 0.24), rgba(0, 229, 255, 0.14) 34%, transparent 66%)`,
          }}
        />
      </Component>
    </div>
  );
}
