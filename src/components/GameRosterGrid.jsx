import { useState } from 'react';
import Tilt3DCard from './Tilt3DCard';
import ScrollDive3D from './ScrollDive3D';
import { GAMES_DATA } from '../data/gamesData';

const FILTER_OPTIONS = [
  'All',
  'Solo & Action',
  'Squad & Multiplayer',
  'Racing & Squad',
  'Solo & PC Esports',
];

export default function GameRosterGrid({
  activeFilter,
  highlightTone,
  onSelectFilter,
  onSelectAndBook,
}) {
  const [cardHourChoices, setCardHourChoices] = useState(() => {
    const initial = {};
    GAMES_DATA.forEach((g) => {
      initial[g.id] = 0;
    });
    return initial;
  });

  const visibleGames = GAMES_DATA.filter(
    (game) => activeFilter === 'All' || game.filters.includes(activeFilter)
  );

  const handleHourPick = (gameId, hourIndex) => {
    setCardHourChoices((prev) => ({ ...prev, [gameId]: hourIndex }));
  };

  return (
    <section id="game-roster" className="section" data-milestone="roster">
      <div className="container">
        <ScrollDive3D className="section-header">
          <span className="hud-eyebrow magenta">Exact 7-Zone Character Roster</span>
          <h2 className="section-title">
            Games, Characters &amp; <span className="gradient-text">Hourly Demo Packs</span>
          </h2>
          <p className="section-subtitle">
            Hover across any card for damped 14° 3D tilt and elevated badges, pick your hour
            pill, and click <strong>Book Slot</strong> to route directly to the booking form.
          </p>
        </ScrollDive3D>

        <div className="roster-filter-bar">
          <div className="roster-tabs" role="tablist" aria-label="Game Category Filters">
            {FILTER_OPTIONS.map((filterName) => (
              <button
                key={filterName}
                type="button"
                className={`roster-tab ${activeFilter === filterName ? 'active' : ''}`}
                onClick={() => onSelectFilter(filterName)}
              >
                {filterName === 'All' ? `All (${GAMES_DATA.length})` : filterName}
              </button>
            ))}
          </div>

          <span className="roster-status-note">
            Showing {visibleGames.length} of {GAMES_DATA.length} Gaming Hub Chennai zones
          </span>
        </div>

        <div className="roster-grid">
          {visibleGames.map((game, idx) => {
            const selectedHourIdx = cardHourChoices[game.id] || 0;
            const activeHour = game.hours[selectedHourIdx] || game.hours[0];

            const highlightClass =
              highlightTone === 'solo' && game.isSoloFriendly
                ? 'highlighted-solo'
                : highlightTone === 'squad' && game.isSquadFriendly
                ? 'highlighted-squad'
                : '';

            return (
              <ScrollDive3D key={game.id} delay={(idx % 3) * 60}>
                <Tilt3DCard
                  className={`game-roster-card ${highlightClass}`}
                  as="article"
                  maxTilt={14}
                  elevateZ={22}
                >
                  {/* Clean Image Container — Faces & Primary Subjects Completely Unobstructed */}
                  <div className="roster-art-box" data-fit={game.fit}>
                    <img
                      src={game.image}
                      alt={`${game.title} — ${game.character}`}
                      loading="lazy"
                    />
                  </div>

                  <div className="roster-card-content z-elevate-2">
                    <div className="roster-badges-row">
                      <span className="character-chip">{game.character}</span>
                      <span className="category-chip">{game.categoryLabel}</span>
                    </div>

                    <h3 className="roster-game-title">{game.title}</h3>

                    <span className="demo-pricing-label">Sample Demo Pricing — Pick Hours</span>

                    <div className="hour-pills-wrap">
                      {game.hours.map((hr, hIdx) => (
                        <button
                          key={hr.label}
                          type="button"
                          className={`hour-pill-btn ${hIdx === selectedHourIdx ? 'active' : ''}`}
                          onClick={() => handleHourPick(game.id, hIdx)}
                        >
                          {hr.label} (₹{hr.price})
                        </button>
                      ))}
                    </div>

                    <div className="roster-card-footer">
                      <div className="selected-rate-readout">
                        <span>Sample Demo Pricing</span>
                        <strong>{activeHour.rateText}</strong>
                      </div>

                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onSelectAndBook(game.id, selectedHourIdx)}
                      >
                        Book Slot
                      </button>
                    </div>
                  </div>
                </Tilt3DCard>
              </ScrollDive3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
