import { useEffect, useRef } from 'react';

/**
 * Full-viewport GPU-smooth HTML5 Canvas backdrop featuring a 3D perspective
 * cyber-grid floor, drifting neon embers/sparks, and subtle mouse/scroll-reactive
 * volumetric cyan & magenta glow.
 */
export default function GameLobbyBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId = null;

    const pointer = { x: 0.5, y: 0.35, targetX: 0.5, targetY: 0.35 };
    let scrollFactor = 0;

    const EMBER_COUNT = 54;
    const embers = Array.from({ length: EMBER_COUNT }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 2.2,
      vy: 0.28 + Math.random() * 0.65,
      vx: (Math.random() - 0.5) * 0.35,
      alpha: 0.25 + Math.random() * 0.55,
      color: i % 3 === 0 ? '255, 46, 147' : i % 5 === 0 ? '123, 44, 191' : '0, 229, 255',
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onPointerMove = (e) => {
      pointer.targetX = e.clientX / Math.max(1, width);
      pointer.targetY = e.clientY / Math.max(1, height);
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollFactor = window.scrollY / maxScroll;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let gridOffset = 0;

    const renderFrame = () => {
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Base obsidian sky gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#050711');
      bgGrad.addColorStop(0.55, '#090e22');
      bgGrad.addColorStop(1, '#050711');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Ambient volumetric cyan & magenta glows reacting to mouse & scroll
      const cyanX = width * (0.18 + pointer.x * 0.12);
      const cyanY = height * (0.2 + scrollFactor * 0.18);
      const cyanGlow = ctx.createRadialGradient(cyanX, cyanY, 0, cyanX, cyanY, width * 0.45);
      cyanGlow.addColorStop(0, 'rgba(0, 229, 255, 0.14)');
      cyanGlow.addColorStop(1, 'rgba(0, 229, 255, 0)');
      ctx.fillStyle = cyanGlow;
      ctx.fillRect(0, 0, width, height);

      const magX = width * (0.82 - pointer.x * 0.1);
      const magY = height * (0.28 + pointer.y * 0.12);
      const magGlow = ctx.createRadialGradient(magX, magY, 0, magX, magY, width * 0.42);
      magGlow.addColorStop(0, 'rgba(255, 46, 147, 0.12)');
      magGlow.addColorStop(1, 'rgba(255, 46, 147, 0)');
      ctx.fillStyle = magGlow;
      ctx.fillRect(0, 0, width, height);

      // 3D Perspective Cyber-Grid Floor
      const horizonY = height * (0.56 - scrollFactor * 0.06);
      const vanishX = width * (0.5 + (pointer.x - 0.5) * 0.08);

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, horizonY, width, height - horizonY);
      ctx.clip();

      // Horizon atmospheric band
      const horizonGlow = ctx.createLinearGradient(0, horizonY, 0, horizonY + 120);
      horizonGlow.addColorStop(0, 'rgba(0, 229, 255, 0.14)');
      horizonGlow.addColorStop(1, 'rgba(0, 229, 255, 0)');
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, horizonY, width, 120);

      // Perspective radiating floor lines
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.14)';
      ctx.lineWidth = 1;
      const numRays = 20;
      for (let i = -numRays; i <= numRays; i++) {
        const bottomX = vanishX + i * (width / 10);
        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY);
        ctx.lineTo(bottomX, height);
        ctx.stroke();
      }

      // Scrolling horizontal depth lines
      if (!prefersReducedMotion) {
        gridOffset = (gridOffset + 0.012) % 1;
      }
      const rows = 14;
      for (let r = 0; r < rows; r++) {
        const t = (r + gridOffset) / rows;
        const y = horizonY + Math.pow(t, 2.35) * (height - horizonY);
        ctx.strokeStyle = `rgba(255, 46, 147, ${(0.04 + t * 0.16).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      // Horizon neon laser line
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.25)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(width, horizonY);
      ctx.stroke();

      // Drifting neon embers/sparks
      for (let i = 0; i < embers.length; i++) {
        const p = embers[i];
        if (!prefersReducedMotion) {
          p.y -= p.vy;
          p.x += p.vx + (pointer.x - 0.5) * 0.25;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="lobby-canvas" aria-hidden="true" />
      <div className="lobby-vignette" aria-hidden="true" />
    </>
  );
}
