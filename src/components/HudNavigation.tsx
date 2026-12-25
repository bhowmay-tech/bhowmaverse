import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Volume2, VolumeX, X, ArrowUpRight } from 'lucide-react';
import { IDENTITY, WORLDS } from '../data/universe';
import { soundEngine } from '../audio/soundEngine';

interface HudNavigationProps {
  activeWorldIndex: number;
  progress: number;
  soundOn: boolean;
  onToggleSound: () => void;
  onNavigateWorld: (worldIndex: number) => void;
  entered: boolean;
}

export function HudNavigation({
  activeWorldIndex,
  progress,
  soundOn,
  onToggleSound,
  onNavigateWorld,
  entered,
}: HudNavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentWorld = WORLDS[activeWorldIndex] ?? WORLDS[0];

  const handleJump = (idx: number) => {
    soundEngine.playTransition();
    onNavigateWorld(idx);
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`hud-bar ${entered ? 'is-visible' : ''}`}>
        <button
          type="button"
          className="hud-brand"
          onClick={() => handleJump(0)}
          aria-label="Return to The Origin"
        >
          <img
            src="/reference/bhowmaverse-logo.png"
            alt="BHOWMAVERSE logo"
            className="brand-logo-img"
            width={28}
            height={28}
          />
          <span className="brand-word">{IDENTITY.brand}</span>
        </button>

        <div className="hud-current-world">
          <span className="mono world-idx">{currentWorld.index}</span>
          <span className="world-sep" />
          <span className="world-name">{currentWorld.name}</span>
        </div>

        <div className="hud-controls">
          <button
            type="button"
            className="hud-btn"
            onClick={onToggleSound}
            aria-label={soundOn ? 'Mute ambient sound' : 'Enable ambient sound'}
            title={soundOn ? 'Mute ambient sound' : 'Enable ambient sound'}
          >
            {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span className="hud-btn-label">{soundOn ? 'ON' : 'SOUND'}</span>
          </button>

          <button
            type="button"
            className="hud-btn hud-btn-menu"
            onClick={() => {
              soundEngine.playTick(600, 0.04);
              setMenuOpen(true);
            }}
            aria-label="Open dimensional navigator"
          >
            <Compass size={15} />
            <span className="hud-btn-label">ATLAS</span>
          </button>
        </div>
      </header>

      {/* Right-edge minimal vertical world waypoint indicator */}
      {entered && (
        <nav className="waypoint-rail" aria-label="World Navigation">
          {WORLDS.map((w, idx) => (
            <button
              key={w.id}
              type="button"
              className={`waypoint-dot ${idx === activeWorldIndex ? 'is-active' : ''}`}
              onClick={() => handleJump(idx)}
              title={`${w.index} — ${w.name}`}
              aria-label={`Jump to ${w.name}`}
            >
              <span className="waypoint-label">{w.shortName}</span>
              <span className="waypoint-pip" />
            </button>
          ))}
        </nav>
      )}

      {/* Subtle hairline bottom dimensional progress indicator */}
      {entered && (
        <div className="progress-track" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ transform: `scaleX(${Math.max(0.02, Math.min(1, progress))})` }}
          />
        </div>
      )}

      {/* Full-screen Dimensional Atlas Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="atlas-overlay"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="atlas-header">
              <div className="atlas-brand-group">
                <img
                  src="/reference/bhowmaverse-logo.png"
                  alt=""
                  className="brand-logo-img brand-logo-sm"
                  width={26}
                  height={26}
                />
                <span className="eyebrow">DIMENSIONAL ATLAS — {IDENTITY.brand}</span>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigator"
              >
                <X size={20} />
              </button>
            </div>

            <div className="atlas-grid">
              {WORLDS.map((world, idx) => (
                <motion.button
                  key={world.id}
                  type="button"
                  className={`atlas-card ${idx === activeWorldIndex ? 'is-current' : ''}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  onClick={() => handleJump(idx)}
                >
                  <div className="atlas-card-top">
                    <span className="mono">{world.index}</span>
                    <ArrowUpRight size={16} />
                  </div>
                  <div className="atlas-card-title">{world.name}</div>
                  <div className="atlas-card-sub">{world.subtitle}</div>
                  <span className="atlas-accent-line" style={{ background: world.accent }} />
                </motion.button>
              ))}
            </div>

            <div className="atlas-footer">
              <span>{IDENTITY.coreConcept}</span>
              <span>{IDENTITY.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
