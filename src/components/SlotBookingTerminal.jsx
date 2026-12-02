import { useState } from 'react';
import Tilt3DCard from './Tilt3DCard';
import ScrollDive3D from './ScrollDive3D';
import { GAMES_DATA } from '../data/gamesData';

const TARGET_BOOKING_NUMBER = '9344896035';
const PLAYER_COUNTS = ['1', '2', '3', '4', '5+'];
const TIME_SLOTS = [
  'Morning 9 AM–12 PM',
  'Afternoon 12 PM–4 PM',
  'Evening 4 PM–8 PM',
  'Night 8 PM–12 AM',
];

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function SlotBookingTerminal({
  terminalRef,
  gameSelectRef,
  selectedGameId,
  selectedHourIndex,
  playMode,
  playerCount,
  isHighlighted,
  onChangeGame,
  onChangeHourIndex,
  onChangePlayMode,
  onChangePlayerCount,
}) {
  const [sessionDate, setSessionDate] = useState(getTodayIso);
  const [timeSlot, setTimeSlot] = useState('Evening 4 PM–8 PM');
  const [playerName, setPlayerName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmedPass, setConfirmedPass] = useState(null);
  const [copied, setCopied] = useState(false);

  const selectedGame = GAMES_DATA.find((g) => g.id === selectedGameId) || GAMES_DATA[0];
  const activeHour = selectedGame.hours[selectedHourIndex] || selectedGame.hours[0];

  const numericPlayers = playerCount === '5+' ? 5 : Number(playerCount);
  const isMultiStation =
    playMode === 'squad' && !activeHour.isSquadPass && selectedGame.id !== 'pro-sim-racing';
  const estimatedTotal = isMultiStation
    ? activeHour.price * Math.max(1, numericPlayers)
    : activeHour.price;

  const rateBreakdown = isMultiStation
    ? `${activeHour.rateText} × ${numericPlayers} stations (${playerCount} Players)`
    : `${activeHour.rateText} • Sample Demo Pricing`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookingId = `GH-CHN-${Math.floor(1000 + Math.random() * 9000)}`;
    const cleanName = playerName.trim() || 'Chennai Challenger';
    const cleanPhone = phone.trim() || '+91 98400 00000';
    const modeLabel =
      playMode === 'squad' ? `Squad (${playerCount} Players)` : 'Solo Player (1 Player)';

    const formattedMessage = [
      `🎮 *GAMING HUB — CHENNAI (SLOT BOOKING)*`,
      `Demo Booking ID: ${bookingId}`,
      `Game / Arena: ${selectedGame.title}`,
      `Character / Zone: ${selectedGame.character}`,
      `Duration: ${activeHour.label}`,
      `Mode & Players: ${modeLabel}`,
      `Date: ${sessionDate}`,
      `Time Slot: ${timeSlot}`,
      `Player / Squad Name: ${cleanName}`,
      `Player Phone: ${cleanPhone}`,
      `Estimated Demo Total: ₹${estimatedTotal}`,
      `Target Desk: ${TARGET_BOOKING_NUMBER}`,
    ].join('\n');

    setCopied(false);
    setConfirmedPass({
      bookingId,
      hub: 'Gaming Hub (Chennai)',
      game: selectedGame.title,
      character: selectedGame.character,
      duration: activeHour.label,
      mode: modeLabel,
      date: sessionDate,
      timeSlot,
      playerName: cleanName,
      phone: cleanPhone,
      total: estimatedTotal,
      formattedMessage,
      whatsappUrl: `https://wa.me/91${TARGET_BOOKING_NUMBER}?text=${encodeURIComponent(
        formattedMessage
      )}`,
    });
  };

  const handleCopyMessage = async () => {
    if (!confirmedPass) return;
    try {
      await navigator.clipboard.writeText(confirmedPass.formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setConfirmedPass(null);
    setPlayerName('');
    setPhone('');
    setCopied(false);
  };

  return (
    <section id="slot-booking" ref={terminalRef} className="section" data-milestone="booking">
      <div className="container">
        <ScrollDive3D className="section-header">
          <span className="hud-eyebrow">Slot Booking Dispatch • {TARGET_BOOKING_NUMBER}</span>
          <h2 className="section-title">
            Book &amp; Send Slot to <span className="gradient-text">Gaming Hub — Chennai</span>
          </h2>
          <p className="section-subtitle">
            Interactive client demo terminal — generates a structured booking pass and routes the
            pre-filled reservation message directly to <strong>{TARGET_BOOKING_NUMBER}</strong>.
          </p>
        </ScrollDive3D>

        <div className="booking-terminal-grid">
          <ScrollDive3D>
            <div className={`terminal-card ${isHighlighted ? 'terminal-highlighted' : ''}`}>
              <div className="terminal-demo-strip">
                <span>⚡ TARGET BOOKING RECIPIENT: {TARGET_BOOKING_NUMBER}</span>
                <span>Gaming Hub, Chennai • Simulated Demo Dispatch</span>
              </div>

              {!confirmedPass ? (
                <form className="terminal-form" onSubmit={handleSubmit}>
                  <div className="terminal-row-2">
                    <div className="hud-field">
                      <label className="hud-label" htmlFor="terminalGameSelect">
                        Game / Arena
                      </label>
                      <select
                        id="terminalGameSelect"
                        ref={gameSelectRef}
                        className="hud-select"
                        value={selectedGame.id}
                        onChange={(e) => onChangeGame(e.target.value)}
                      >
                        {GAMES_DATA.map((g) => (
                          <option key={g.id} value={g.id}>
                            {g.title} ({g.character})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="hud-field">
                      <span className="hud-label">Mapped Character / Zone</span>
                      <div className="character-preview-chip">
                        <strong>{selectedGame.character}</strong>
                        <span>{selectedGame.categoryLabel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="hud-field">
                    <span className="hud-label">Duration Selector</span>
                    <div className="pill-group">
                      {selectedGame.hours.map((hr, idx) => (
                        <button
                          key={hr.label}
                          type="button"
                          className={`hud-pill-btn ${idx === selectedHourIndex ? 'active' : ''}`}
                          onClick={() => onChangeHourIndex(idx)}
                        >
                          {hr.label === 'Squad Night Pass' ? 'Squad Pass' : hr.label} • ₹{hr.price}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="terminal-row-2">
                    <div className="hud-field">
                      <span className="hud-label">Play Style</span>
                      <div className="pill-group">
                        <button
                          type="button"
                          className={`hud-pill-btn ${playMode === 'solo' ? 'active' : ''}`}
                          onClick={() => onChangePlayMode('solo')}
                        >
                          Solo Player
                        </button>
                        <button
                          type="button"
                          className={`hud-pill-btn ${playMode === 'squad' ? 'active-squad' : ''}`}
                          onClick={() => onChangePlayMode('squad')}
                        >
                          Squad
                        </button>
                      </div>
                    </div>

                    <div className="hud-field">
                      <span className="hud-label">Player Count</span>
                      <div className="pill-group">
                        {PLAYER_COUNTS.map((cnt) => (
                          <button
                            key={cnt}
                            type="button"
                            className={`hud-pill-btn ${playerCount === cnt ? 'active' : ''}`}
                            onClick={() => onChangePlayerCount(cnt)}
                          >
                            {cnt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="terminal-row-2">
                    <div className="hud-field">
                      <label className="hud-label" htmlFor="terminalDateInput">
                        Date
                      </label>
                      <input
                        id="terminalDateInput"
                        type="date"
                        className="hud-input"
                        value={sessionDate}
                        min={getTodayIso()}
                        onChange={(e) => setSessionDate(e.target.value)}
                        required
                      />
                    </div>

                    <div className="hud-field">
                      <span className="hud-label">Time Slot</span>
                      <div className="pill-group">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            className={`hud-pill-btn ${timeSlot === slot ? 'active' : ''}`}
                            onClick={() => setTimeSlot(slot)}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="terminal-row-2">
                    <div className="hud-field">
                      <label className="hud-label" htmlFor="terminalPlayerName">
                        Player / Squad Name
                      </label>
                      <input
                        id="terminalPlayerName"
                        type="text"
                        className="hud-input"
                        placeholder="e.g., Vikram / Chennai Strikers"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="hud-field">
                      <label className="hud-label" htmlFor="terminalPhoneInput">
                        Player Contact Number
                      </label>
                      <input
                        id="terminalPhoneInput"
                        type="tel"
                        className="hud-input"
                        placeholder="+91 98400 12345"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Confirm &amp; Send Booking Message
                  </button>
                </form>
              ) : (
                <div className="digital-arena-pass" aria-live="polite">
                  <div className="pass-top-bar">
                    <span className="pass-status-badge">
                      ✓ Booking Pass Ready • Target: {TARGET_BOOKING_NUMBER}
                    </span>
                    <span className="pass-booking-code">{confirmedPass.bookingId}</span>
                  </div>

                  <div>
                    <h3 style={{ margin: '0 0 0.25rem', fontFamily: 'var(--font-display)' }}>
                      Booking Pass &amp; Sent Message Preview
                    </h3>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      Your Gaming Hub, Chennai slot message is queued and ready to dispatch directly
                      to <strong>{TARGET_BOOKING_NUMBER}</strong>.
                    </p>
                  </div>

                  <div className="pass-grid">
                    <div className="pass-cell">
                      <span>Venue</span>
                      <strong>{confirmedPass.hub}</strong>
                    </div>
                    <div className="pass-cell">
                      <span>Recipient Desk</span>
                      <strong style={{ color: 'var(--cyan)' }}>{TARGET_BOOKING_NUMBER}</strong>
                    </div>
                    <div className="pass-cell">
                      <span>Game / Arena</span>
                      <strong>{confirmedPass.game}</strong>
                    </div>
                    <div className="pass-cell">
                      <span>Character / Zone</span>
                      <strong>{confirmedPass.character}</strong>
                    </div>
                    <div className="pass-cell">
                      <span>Duration &amp; Mode</span>
                      <strong>
                        {confirmedPass.duration} • {confirmedPass.mode}
                      </strong>
                    </div>
                    <div className="pass-cell">
                      <span>Date &amp; Slot</span>
                      <strong>
                        {confirmedPass.date} • {confirmedPass.timeSlot}
                      </strong>
                    </div>
                    <div className="pass-cell">
                      <span>Player / Squad</span>
                      <strong>
                        {confirmedPass.playerName} ({confirmedPass.phone})
                      </strong>
                    </div>
                    <div className="pass-cell">
                      <span>Estimated Demo Total</span>
                      <strong style={{ color: '#6ee7b7' }}>₹{confirmedPass.total}</strong>
                    </div>
                  </div>

                  <div className="sent-message-preview">
                    <div className="sent-message-label">
                      Pre-Filled Message Queued for {TARGET_BOOKING_NUMBER}
                    </div>
                    <pre className="sent-message-body">{confirmedPass.formattedMessage}</pre>
                  </div>

                  <div className="pass-action-row">
                    <a
                      href={confirmedPass.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      Send via WhatsApp to {TARGET_BOOKING_NUMBER}
                    </a>
                    <button type="button" className="btn btn-outline" onClick={handleCopyMessage}>
                      {copied ? '✓ Message Copied' : 'Copy Message'}
                    </button>
                    <button type="button" className="btn btn-outline" onClick={handleReset}>
                      Book Another Slot
                    </button>
                  </div>
                </div>
              )}
            </div>
          </ScrollDive3D>

          {/* Live Calculated Demo Summary Card */}
          <ScrollDive3D delay={100}>
            <Tilt3DCard className="terminal-summary-card" as="aside" maxTilt={10} elevateZ={16}>
              <div className="summary-top z-elevate-1">
                <h3>Live Demo Summary</h3>
                <span className="chennai-tag">TO: {TARGET_BOOKING_NUMBER}</span>
              </div>

              <div className="summary-preview-card z-elevate-2">
                <img src={selectedGame.image} alt={selectedGame.title} />
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.92rem' }}>
                    {selectedGame.title}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--cyan)', marginTop: '0.18rem' }}>
                    {selectedGame.character}
                  </div>
                </div>
              </div>

              <div className="summary-lines z-elevate-1">
                <div className="summary-line">
                  <span>Venue</span>
                  <strong>Gaming Hub, Chennai</strong>
                </div>
                <div className="summary-line">
                  <span>Booking Recipient</span>
                  <strong style={{ color: 'var(--cyan)' }}>{TARGET_BOOKING_NUMBER}</strong>
                </div>
                <div className="summary-line">
                  <span>Duration</span>
                  <strong>{activeHour.label}</strong>
                </div>
                <div className="summary-line">
                  <span>Play Style</span>
                  <strong>
                    {playMode === 'squad'
                      ? `Squad (${playerCount} Players)`
                      : 'Solo Player (1 Player)'}
                  </strong>
                </div>
                <div className="summary-line">
                  <span>Date &amp; Slot</span>
                  <strong>
                    {sessionDate} • {timeSlot}
                  </strong>
                </div>
              </div>

              <div className="summary-total-panel z-elevate-3">
                <div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Estimated Demo Total
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    {rateBreakdown}
                  </div>
                </div>
                <div className="summary-total-price">₹{estimatedTotal}</div>
              </div>
            </Tilt3DCard>
          </ScrollDive3D>
        </div>
      </div>
    </section>
  );
}
