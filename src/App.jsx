import { useEffect, useRef, useState } from 'react';
import GameLobbyBackground from './components/GameLobbyBackground';
import Navbar from './components/Navbar';
import HeroArena from './components/HeroArena';
import GameRosterGrid from './components/GameRosterGrid';
import SlotBookingTerminal from './components/SlotBookingTerminal';
import BottomFrontMessageBar from './components/BottomFrontMessageBar';
import Footer from './components/Footer';
import {
  GAMES_DATA,
  MILESTONE_SPEECH,
  PROMPT_RESPONSES,
} from './data/gamesData';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activePrompt, setActivePrompt] = useState(null);
  const [speech, setSpeech] = useState(MILESTONE_SPEECH.hero);
  const [speechRevision, setSpeechRevision] = useState(0);

  const [activeFilter, setActiveFilter] = useState('All');
  const [highlightTone, setHighlightTone] = useState(null);

  const [selectedGameId, setSelectedGameId] = useState(GAMES_DATA[0].id);
  const [selectedHourIndex, setSelectedHourIndex] = useState(0);
  const [playMode, setPlayMode] = useState('solo');
  const [playerCount, setPlayerCount] = useState('1');
  const [terminalHighlighted, setTerminalHighlighted] = useState(false);

  const terminalRef = useRef(null);
  const gameSelectRef = useRef(null);
  const lastManualPromptRef = useRef(0);
  const activeMilestoneRef = useRef('hero');

  // Track vertical scroll progress (0 to 100%)
  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const top = window.scrollY || document.documentElement.scrollTop;
        const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setScrollProgress(Math.min(100, (top / total) * 100));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Scroll milestone speech updates
  useEffect(() => {
    const sections = document.querySelectorAll('[data-milestone]');
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const milestone = entry.target.getAttribute('data-milestone');
          if (!milestone || milestone === activeMilestoneRef.current) return;

          activeMilestoneRef.current = milestone;
          if (Date.now() - lastManualPromptRef.current < 5000) return;

          const nextLine = MILESTONE_SPEECH[milestone];
          if (nextLine) {
            setSpeech(nextLine);
            setSpeechRevision((r) => r + 1);
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const triggerTerminalHighlight = () => {
    setTerminalHighlighted(false);
    requestAnimationFrame(() => {
      setTerminalHighlighted(true);
    });
  };

  const jumpToBookingTerminal = () => {
    terminalRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    triggerTerminalHighlight();
    setTimeout(() => {
      gameSelectRef.current?.focus({ preventScroll: true });
    }, 650);
  };

  const handlePromptAction = (promptKey) => {
    const response = PROMPT_RESPONSES[promptKey];
    if (!response) return;

    lastManualPromptRef.current = Date.now();
    setActivePrompt(promptKey);
    setSpeech(response);
    setSpeechRevision((r) => r + 1);

    if (promptKey === 'solo') {
      setActiveFilter('Solo & Action');
      setHighlightTone('solo');
      setPlayMode('solo');
      setPlayerCount('1');
    } else if (promptKey === 'squad') {
      setActiveFilter('Squad & Multiplayer');
      setHighlightTone('squad');
      setPlayMode('squad');
      setPlayerCount((prev) => (prev === '1' ? '4' : prev));

      const currentGame = GAMES_DATA.find((g) => g.id === selectedGameId);
      if (currentGame && !currentGame.isSquadFriendly) {
        setSelectedGameId('wwe-bloodline');
        setSelectedHourIndex(0);
      }
    } else if (promptKey === 'book') {
      jumpToBookingTerminal();
    }
  };

  const handleSelectFilter = (filterName) => {
    setActiveFilter(filterName);
    if (filterName === 'Solo & Action') {
      setHighlightTone('solo');
    } else if (filterName === 'Squad & Multiplayer') {
      setHighlightTone('squad');
    } else {
      setHighlightTone(null);
    }
  };

  const handleSelectAndBook = (gameId, hourIdx) => {
    const game = GAMES_DATA.find((g) => g.id === gameId) || GAMES_DATA[0];
    const safeIdx = Math.min(hourIdx, game.hours.length - 1);
    const chosenHour = game.hours[safeIdx];

    setSelectedGameId(game.id);
    setSelectedHourIndex(safeIdx);

    if (chosenHour.isSquadPass || !game.isSoloFriendly) {
      setPlayMode('squad');
      setPlayerCount((prev) => (prev === '1' ? '4' : prev));
    }

    jumpToBookingTerminal();
  };

  const handleChangeGame = (gameId) => {
    const game = GAMES_DATA.find((g) => g.id === gameId) || GAMES_DATA[0];
    setSelectedGameId(game.id);
    setSelectedHourIndex(0);
    if (!game.isSoloFriendly) {
      setPlayMode('squad');
      setPlayerCount((prev) => (prev === '1' ? '4' : prev));
    }
  };

  const handleChangeHourIndex = (idx) => {
    const game = GAMES_DATA.find((g) => g.id === selectedGameId) || GAMES_DATA[0];
    const chosen = game.hours[idx];
    setSelectedHourIndex(idx);
    if (chosen?.isSquadPass) {
      setPlayMode('squad');
      setPlayerCount((prev) => (prev === '1' ? '4' : prev));
    }
  };

  const handleChangePlayMode = (mode) => {
    setPlayMode(mode);
    if (mode === 'solo') {
      setPlayerCount('1');
    } else if (playerCount === '1') {
      setPlayerCount('4');
    }
  };

  const handleChangePlayerCount = (cnt) => {
    setPlayerCount(cnt);
    if (cnt === '1') {
      setPlayMode('solo');
    } else {
      setPlayMode('squad');
    }
  };

  return (
    <>
      <GameLobbyBackground />

      <div className="hud-progress-track" aria-hidden="true">
        <div
          className="hud-progress-fill"
          style={{ width: `${scrollProgress.toFixed(2)}%` }}
        />
      </div>

      <div className="app-shell">
        <Navbar />

        <main>
          <HeroArena
            speech={speech}
            speechRevision={speechRevision}
            activePrompt={activePrompt}
            onPromptAction={handlePromptAction}
          />

          <GameRosterGrid
            activeFilter={activeFilter}
            highlightTone={highlightTone}
            onSelectFilter={handleSelectFilter}
            onSelectAndBook={handleSelectAndBook}
          />

          <SlotBookingTerminal
            terminalRef={terminalRef}
            gameSelectRef={gameSelectRef}
            selectedGameId={selectedGameId}
            selectedHourIndex={selectedHourIndex}
            playMode={playMode}
            playerCount={playerCount}
            isHighlighted={terminalHighlighted}
            onChangeGame={handleChangeGame}
            onChangeHourIndex={handleChangeHourIndex}
            onChangePlayMode={handleChangePlayMode}
            onChangePlayerCount={handleChangePlayerCount}
          />
        </main>

        <Footer />
      </div>

      <BottomFrontMessageBar onJumpToBooking={jumpToBookingTerminal} />
    </>
  );
}
