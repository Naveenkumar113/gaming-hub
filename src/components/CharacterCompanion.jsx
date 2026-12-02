import { useEffect, useState } from 'react';
import Tilt3DCard from './Tilt3DCard';
import { COMPANION_AVATARS } from '../data/gamesData';

export default function CharacterCompanion({
  speech,
  speechRevision,
  activePrompt,
  onPromptAction,
}) {
  const [avatarKey, setAvatarKey] = useState('vice');
  const [typedTamil, setTypedTamil] = useState(speech.tamil);
  const [isSpeaking, setIsSpeaking] = useState(true);

  const avatar = COMPANION_AVATARS[avatarKey];

  // Typewriter reveal + live "SPEAKING" indicator whenever speech changes
  useEffect(() => {
    const fullText = speech.tamil || '';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTypedTamil(fullText);
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    setTypedTamil('');

    let index = 0;
    const stepSize = Math.max(1, Math.ceil(fullText.length / 42));
    const interval = setInterval(() => {
      index += stepSize;
      if (index >= fullText.length) {
        setTypedTamil(fullText);
        clearInterval(interval);
        setTimeout(() => setIsSpeaking(false), 700);
      } else {
        setTypedTamil(fullText.slice(0, index));
      }
    }, 24);

    return () => clearInterval(interval);
  }, [speech.tamil, speechRevision]);

  return (
    <Tilt3DCard className="companion-panel" maxTilt={8} elevateZ={14}>
      <div className="companion-header z-elevate-1">
        <span className={`companion-badge ${isSpeaking ? 'is-speaking' : ''}`}>
          <span className="status-dot" />
          {isSpeaking ? 'SPEAKING • CHENNAI HOST' : 'GAMING HUB GUIDE'}
        </span>

        <div className="avatar-toggle-group" role="group" aria-label="Switch Character Guide Avatar">
          <button
            type="button"
            className={`avatar-toggle-btn ${avatarKey === 'vice' ? 'active' : ''}`}
            onClick={() => setAvatarKey('vice')}
          >
            Vice Enforcer
          </button>
          <button
            type="button"
            className={`avatar-toggle-btn ${avatarKey === 'spider' ? 'active' : ''}`}
            onClick={() => setAvatarKey('spider')}
          >
            Spider-Man
          </button>
        </div>
      </div>

      <div className="companion-body z-elevate-2">
        {/* 3D Framed Character Card with subtle idle breathing float & zero face obstruction */}
        <div className="companion-rim-frame companion-idle-float">
          <div className="companion-rim-inner">
            <div className="companion-photo-box">
              <img src={avatar.image} alt={`${avatar.name} — Gaming Hub Chennai`} />
            </div>
            <div className="companion-photo-caption">
              <span className="companion-photo-name">{avatar.name}</span>
              <span className="companion-photo-role">{avatar.role}</span>
            </div>
          </div>
        </div>

        {/* High-Contrast Speech Bubble with Pointer Tail & Typewriter Reveal */}
        <div className="speech-bubble-box" data-tone={speech.tone || 'solo'}>
          <div className="speech-top-row">
            <span className="speech-mode-tag">{speech.tag}</span>
            <div className={`voice-eq ${isSpeaking ? 'active-speaking' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>

          <div key={speechRevision} className="speech-animated-body">
            <p className="speech-tamil-line">
              {typedTamil}
              {isSpeaking && <span className="type-caret" aria-hidden="true">|</span>}
            </p>
            <p className="speech-english-sub">{speech.helper}</p>
          </div>

          <span className="speech-status-tag">{speech.status}</span>
        </div>
      </div>

      {/* Mandatory Tamil Quick-Action Buttons */}
      <div className="tamil-quick-grid z-elevate-3">
        <button
          type="button"
          className={`tamil-quick-btn ${activePrompt === 'solo' ? 'active' : ''}`}
          data-tone="solo"
          onClick={() => onPromptAction('solo')}
        >
          <span className="quick-btn-ta">விளையாடுறீங்களா?</span>
          <span className="quick-btn-en">Solo &amp; Action Games</span>
        </button>

        <button
          type="button"
          className={`tamil-quick-btn ${activePrompt === 'squad' ? 'active' : ''}`}
          data-tone="squad"
          onClick={() => onPromptAction('squad')}
        >
          <span className="quick-btn-ta">உங்க ஸ்குவாட கூட்டிட்டு வரீங்களா?</span>
          <span className="quick-btn-en">Squad &amp; Multiplayer</span>
        </button>

        <button
          type="button"
          className={`tamil-quick-btn ${activePrompt === 'book' ? 'active' : ''}`}
          data-tone="book"
          onClick={() => onPromptAction('book')}
        >
          <span className="quick-btn-ta">இப்ப ஸ்லாட் புக் பண்ணலாமா?</span>
          <span className="quick-btn-en">Book Slot • 9344896035</span>
        </button>
      </div>
    </Tilt3DCard>
  );
}
