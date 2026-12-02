import { useEffect, useState } from 'react';
import CharacterCompanion from './CharacterCompanion';
import ScrollDive3D from './ScrollDive3D';
import Tilt3DCard from './Tilt3DCard';

export default function HeroArena({
  speech,
  speechRevision,
  activePrompt,
  onPromptAction,
}) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(window.scrollY || 0);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Multi-layer 3D depth parallax calculations
  const bgDepth = Math.min(72, scrollY * 0.16);
  const midDepth = Math.min(54, scrollY * 0.11);
  const fgDive = Math.min(1, scrollY / 900);

  return (
    <>
      <section id="hero-arena" className="hero-arena-section" data-milestone="hero">
        <div className="container">
          <div
            className="hero-hud-frame"
            style={{
              transform: `perspective(1400px) translateZ(${(-fgDive * 28).toFixed(1)}px) scale(${(
                1 -
                fgDive * 0.025
              ).toFixed(4)})`,
            }}
          >
            {/* HUD Corner Brackets */}
            <span className="hud-bracket tl" aria-hidden="true" />
            <span className="hud-bracket tr" aria-hidden="true" />
            <span className="hud-bracket bl" aria-hidden="true" />
            <span className="hud-bracket br" aria-hidden="true" />

            {/* Multi-Layer 3D Parallax Hero Arena Backdrop (Image 2 & Image 6) */}
            <div className="hero-backdrop-layers" aria-hidden="true">
              <img
                src="/30b68a258106485.Y3JvcCwxOTk5LDE1NjQsMCw0OQ.jpg"
                alt=""
                className="hero-bg-layer left"
                style={{
                  transform: `translate3d(${(-bgDepth * 0.15).toFixed(1)}px, ${(
                    bgDepth * 0.8
                  ).toFixed(1)}px, 0) scale(1.08)`,
                }}
              />
              <img
                src="/correct-size-wallpaper-px-px-px-px-458223335.webp"
                alt=""
                className="hero-bg-layer right"
                style={{
                  transform: `translate3d(${(midDepth * 0.15).toFixed(1)}px, ${(
                    -midDepth * 0.65
                  ).toFixed(1)}px, 0) scale(1.08)`,
                }}
              />
            </div>

            <div className="hero-main-grid">
              <div className="hero-left-col">
                <span className="hero-lobby-pill">
                  <span className="status-dot" />
                  AAA Game Lobby • Gaming Hub Chennai
                </span>

                <h1 className="hero-headline">
                  Dive Into <span className="gradient-text">Gaming Hub Chennai</span> 3D Arena
                </h1>

                <p className="hero-lead">
                  Built in React JS to pitch 10 Chennai gaming center clients — featuring
                  scroll-driven 3D Z-space dive animations, a live cyber-grid lobby, talking
                  Tamil/Tanglish character host, and slot booking dispatched to{' '}
                  <strong>9344896035</strong>.
                </p>

                <div className="hero-cta-group">
                  <a href="#game-roster" className="btn btn-primary">
                    Explore 7 Games &amp; Hours
                  </a>
                  <a href="#slot-booking" className="btn btn-outline">
                    Book Slot • 9344896035
                  </a>
                </div>

                <div className="hero-arena-strip">
                  <div className="mini-arena-card">
                    <img
                      src="/30b68a258106485.Y3JvcCwxOTk5LDE1NjQsMCw0OQ.jpg"
                      alt="Pro Sim Racing Cockpit & Billiards Lounge"
                    />
                    <div>
                      <div className="mini-arena-title">Sim Racing &amp; Billiards</div>
                      <div className="mini-arena-sub">From ₹120 / 30 Mins</div>
                    </div>
                  </div>

                  <div className="mini-arena-card">
                    <img
                      src="/correct-size-wallpaper-px-px-px-px-458223335.webp"
                      alt="Triple-Monitor Pro PC Esports Rig"
                    />
                    <div>
                      <div className="mini-arena-title">Triple-Monitor PC Rig</div>
                      <div className="mini-arena-sub">From ₹140 / 1 Hr</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <CharacterCompanion
                  speech={speech}
                  speechRevision={speechRevision}
                  activePrompt={activePrompt}
                  onPromptAction={onPromptAction}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated 3D Scroll Dive & Parallax Arena Showcase (Image 2 & Image 6) */}
      <section id="arena-showcase" className="section">
        <div className="container">
          <ScrollDive3D className="section-header">
            <span className="hud-eyebrow">3D Scroll Dive &amp; Parallax Arena</span>
            <h2 className="section-title">
              Chennai <span className="gradient-text">Sim Racing &amp; Esports Rigs</span>
            </h2>
            <p className="section-subtitle">
              Scroll to dive forward from deeper Z-space into the arena while multi-layer
              sim racing and esports visuals glide at distinct parallax depths.
            </p>
          </ScrollDive3D>

          <div className="arena-duo-grid">
            <ScrollDive3D delay={40}>
              <Tilt3DCard className="arena-feature-card" as="article" maxTilt={13} elevateZ={22}>
                <div className="arena-feature-media">
                  <img
                    src="/30b68a258106485.Y3JvcCwxOTk5LDE1NjQsMCw0OQ.jpg"
                    alt="Pro Sim Racing & Billiards Lounge at Gaming Hub Chennai"
                    style={{
                      transform: `translate3d(0, ${((scrollY - 350) * 0.06).toFixed(
                        1
                      )}px, 0) scale(1.08)`,
                    }}
                  />
                </div>
                <div className="arena-feature-body z-elevate-2">
                  <div className="roster-badges-row">
                    <span className="character-chip">Racing Cockpit &amp; Billiards Arena</span>
                    <span className="category-chip">30 Mins • 1 Hr • 2 Hrs</span>
                  </div>
                  <h3 className="arena-feature-title">Pro Sim Racing &amp; Billiards Lounge</h3>
                  <p className="section-subtitle" style={{ fontSize: '0.94rem' }}>
                    Force-feedback bucket racing cockpits and a neon billiards arena crafted for
                    solo time trials and Chennai squad challenges.
                  </p>
                </div>
              </Tilt3DCard>
            </ScrollDive3D>

            <ScrollDive3D delay={110}>
              <Tilt3DCard className="arena-feature-card" as="article" maxTilt={13} elevateZ={22}>
                <div className="arena-feature-media">
                  <img
                    src="/correct-size-wallpaper-px-px-px-px-458223335.webp"
                    alt="Triple-monitor Pro PC Esports Rig"
                    style={{
                      transform: `translate3d(0, ${(-(scrollY - 350) * 0.05).toFixed(
                        1
                      )}px, 0) scale(1.08)`,
                    }}
                  />
                </div>
                <div className="arena-feature-body z-elevate-2">
                  <div className="roster-badges-row">
                    <span className="character-chip">Cyber Vanguard • PC Esports</span>
                    <span className="category-chip">1 Hr • 2 Hrs • 3 Hrs • 5 Hrs</span>
                  </div>
                  <h3 className="arena-feature-title">Pro PC Esports &amp; FPS / Battle Royale Rig</h3>
                  <p className="section-subtitle" style={{ fontSize: '0.94rem' }}>
                    Triple-monitor ultraviolet setups built for competitive FPS, Battle Royale,
                    and 5-hour marathon gaming sessions.
                  </p>
                </div>
              </Tilt3DCard>
            </ScrollDive3D>
          </div>
        </div>
      </section>
    </>
  );
}
