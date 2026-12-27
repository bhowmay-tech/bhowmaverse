import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Monitor, Volume2, VolumeX } from 'lucide-react';
import { IDENTITY } from '../data/universe';

interface IntroOverlayProps {
  visible: boolean;
  ready: boolean;
  soundOn: boolean;
  onToggleSound: () => void;
  onEnter: () => void;
  onSkip: () => void;
}

export function IntroOverlay({
  visible,
  ready,
  soundOn,
  onToggleSound,
  onEnter,
  onSkip,
}: IntroOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.section
          className="intro-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Enter Bhowmaverse"
        >
          <div className="intro-top-bar">
            <div className="atlas-brand-group">
              <img
                src="/reference/bhowmaverse-logo.png"
                alt=""
                className="brand-logo-img brand-logo-sm"
                width={26}
                height={26}
              />
              <span className="eyebrow">DIMENSIONAL GATEWAY · 00</span>
            </div>
            <div className="intro-top-actions">
              <button
                type="button"
                className="intro-ghost-btn"
                onClick={onToggleSound}
                aria-label={soundOn ? 'Mute ambient sound' : 'Enable ambient sound'}
              >
                {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span>{soundOn ? 'AUDIO ON' : 'AUDIO OFF'}</span>
              </button>
              <button type="button" className="intro-ghost-btn" onClick={onSkip}>
                SKIP INTRO
              </button>
            </div>
          </div>

          <div className="intro-center">
            <motion.img
              src="/reference/bhowmaverse-logo.png"
              alt="BHOWMAVERSE emblem"
              className="intro-logo-mark"
              width={72}
              height={72}
              initial={{ opacity: 0, scale: 0.86, y: 10 }}
              animate={{ opacity: ready ? 1 : 0, scale: ready ? 1 : 0.86, y: ready ? 0 : 10 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            />
            <motion.p
              className="intro-concept"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: ready ? 0.78 : 0, y: ready ? 0 : 12 }}
              transition={{ duration: 0.85, delay: 0.25 }}
            >
              {IDENTITY.coreConcept}
            </motion.p>

            <motion.h1
              className="intro-wordmark"
              initial={{ opacity: 0, letterSpacing: '0.26em', y: 18 }}
              animate={{
                opacity: ready ? 1 : 0,
                letterSpacing: ready ? '0.12em' : '0.26em',
                y: ready ? 0 : 18,
              }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            >
              {IDENTITY.brand}
            </motion.h1>

            <motion.p
              className="intro-quote"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 12 }}
              transition={{ duration: 0.9, delay: 0.75 }}
            >
              “{IDENTITY.introQuote}”
            </motion.p>

            <motion.div
              className="intro-cta-wrap"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 16 }}
              transition={{ duration: 0.9, delay: 1.0 }}
            >
              <button type="button" className="enter-universe-btn" onClick={onEnter}>
                <span>ENTER THE UNIVERSE</span>
                <ArrowRight size={16} />
              </button>
              <p className="intro-desktop-note" role="note">
                <Monitor size={13} aria-hidden="true" />
                <span>NOTE: On mobile phones, keep in Desktop Mode for the best 3D experience.</span>
              </p>
            </motion.div>
          </div>

          <div className="intro-bottom">
            <span className="mono">{IDENTITY.fullName}</span>
            <span className="mono">SCROLL · EXPLORE · INTERACT</span>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
