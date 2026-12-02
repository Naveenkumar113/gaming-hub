import BrokenSlateCrest from './BrokenSlateCrest';

export default function Footer() {
  return (
    <footer className="hud-footer">
      <div className="container hud-footer-inner">
        <div className="brand-lockup">
          <BrokenSlateCrest size={44} />
          <div className="brand-title-block">
            <span className="brand-wordmark" style={{ fontSize: '1rem' }}>
              Gaming Hub • Chennai
            </span>
            <span className="arena-status-pill">Booking Contact: 9344896035</span>
          </div>
        </div>

        <p className="footer-note">
          Client Presentation Demo: 3D scroll dive animations, talking character prompts, hourly
          options, and slot booking message routing to 9344896035 are interactive demo features
          built for gaming center clients.
        </p>
      </div>
    </footer>
  );
}
