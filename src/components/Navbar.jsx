import { useState } from 'react';
import BrokenSlateCrest from './BrokenSlateCrest';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="hud-navbar">
      <div className="hud-navbar-inner">
        <a href="#hero-arena" className="brand-lockup" onClick={closeMenu}>
          <BrokenSlateCrest size={48} />
          <div className="brand-title-block">
            <div className="brand-title-row">
              <span className="brand-wordmark">GAMING HUB</span>
              <span className="chennai-tag">CHENNAI</span>
            </div>
            <span className="arena-status-pill">
              <span className="status-dot" />
              CHENNAI ARENA • ONLINE
            </span>
          </div>
        </a>

        <nav className={`hud-nav-links ${menuOpen ? 'open' : ''}`} aria-label="Primary Navigation">
          <a href="#hero-arena" onClick={closeMenu}>
            Lobby &amp; Host
          </a>
          <a href="#arena-showcase" onClick={closeMenu}>
            3D Arena
          </a>
          <a href="#game-roster" onClick={closeMenu}>
            7 Games &amp; Hours
          </a>
          <a href="#slot-booking" onClick={closeMenu}>
            Book Slot
          </a>
        </nav>

        <div className="hud-nav-actions">
          <a href="#slot-booking" className="btn btn-primary btn-sm">
            Book Demo Slot
          </a>
          <button
            type="button"
            className="mobile-toggle-btn"
            aria-label="Toggle Navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}
