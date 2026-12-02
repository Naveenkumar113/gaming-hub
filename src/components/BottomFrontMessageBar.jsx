import { useState } from 'react';

export default function BottomFrontMessageBar({ onJumpToBooking }) {
  const [collapsed, setCollapsed] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return (
      <button
        type="button"
        className="bottom-bar-reopen-btn"
        onClick={() => {
          setDismissed(false);
          setCollapsed(false);
        }}
      >
        ⚡ Gaming Hub Chennai • Open Arena Bar
      </button>
    );
  }

  return (
    <aside
      className={`bottom-front-bar ${collapsed ? 'is-collapsed' : ''}`}
      aria-label="Gaming Hub Chennai Live Arena Notice"
    >
      <div className="bottom-front-inner">
        <div className="bottom-front-msg">
          <span className="status-dot" />
          <span className="bottom-front-text">
            <strong>GAMING HUB CHENNAI</strong> • Solo &amp; Squad Slots Open • Scroll to Dive
            Into 3D Arena
          </span>
        </div>

        {!collapsed && (
          <div className="bottom-front-actions">
            <a
              href="https://wa.me/919344896035"
              target="_blank"
              rel="noopener noreferrer"
              className="bottom-phone-chip"
            >
              📲 Desk: 9344896035
            </a>
            <button
              type="button"
              className="btn btn-primary btn-xs"
              onClick={onJumpToBooking}
            >
              Book Slot
            </button>
          </div>
        )}

        <div className="bottom-bar-controls">
          <button
            type="button"
            className="bottom-ctrl-btn"
            aria-label={collapsed ? 'Expand arena bar' : 'Collapse arena bar'}
            onClick={() => setCollapsed((c) => !c)}
          >
            {collapsed ? '▲' : '▼'}
          </button>
          <button
            type="button"
            className="bottom-ctrl-btn"
            aria-label="Dismiss arena bar"
            onClick={() => setDismissed(true)}
          >
            ✕
          </button>
        </div>
      </div>
    </aside>
  );
}
