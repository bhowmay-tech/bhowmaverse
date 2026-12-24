import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, X, ArrowDown } from 'lucide-react';
import {
  DRIVERS,
  IDENTITY,
  PROJECTS,
  SKILLS,
  STRENGTHS,
  THINKING_INTRO,
  THINKING_PILLARS,
  THINKING_SNAPSHOT,
  WEAKNESSES,
  type ProjectItem,
  type SkillNode,
} from '../data/universe';
import { soundEngine } from '../audio/soundEngine';

interface WorldStoryOverlayProps {
  entered: boolean;
  activeWorldIndex: number;
  progress: number;
  selectedSkill: SkillNode | null;
  onSelectSkill: (skill: SkillNode | null) => void;
  onSelectProject: (project: ProjectItem) => void;
  onNextWorld: () => void;
}

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -14 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
};

export function WorldStoryOverlay({
  entered,
  activeWorldIndex,
  progress,
  selectedSkill,
  onSelectSkill,
  onSelectProject,
  onNextWorld,
}: WorldStoryOverlayProps) {
  const [copied, setCopied] = useState(false);
  const [thinkingTab, setThinkingTab] = useState<'mindset' | 'strengths' | 'growth' | 'drivers'>('mindset');

  if (!entered || progress < 0.045) return null;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      soundEngine.playTick(820, 0.045);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${IDENTITY.email}`;
    }
  };

  return (
    <div className="story-layer">
      <AnimatePresence mode="wait">
        {/* WORLD 01 — THE ORIGIN (Sleek Low-Profile Dock Keeping Full Defender + Portrait Clear) */}
        {activeWorldIndex === 0 && (
          <motion.div key="origin" className="story-frame story-origin" {...fadeUp}>
            <div className="origin-scrim" aria-hidden="true" />
            <div className="origin-corner origin-corner-tl" aria-hidden="true" />
            <div className="origin-corner origin-corner-tr" aria-hidden="true" />

            <div className="origin-dock">
              <div className="origin-identity-card">
                <div className="origin-meta-row">
                  <span className="origin-live-pill">
                    <span className="origin-live-dot" />
                    <span>01 / THE ORIGIN</span>
                  </span>
                  <span className="mono origin-location-tag">{IDENTITY.location}</span>
                  <span className="origin-college-inline">{IDENTITY.college}</span>
                </div>

                <h2 className="origin-display-title">
                  <span>GAGAN SAI </span>
                  <span className="origin-title-accent">SARVA BHOWMA</span>
                </h2>

                <div className="origin-sub-row">
                  <div className="origin-role-chips" aria-label="Roles">
                    {IDENTITY.roles.split('|').map((role) => (
                      <span key={role.trim()} className="origin-role-chip">
                        {role.trim()}
                      </span>
                    ))}
                  </div>
                  <p className="origin-bio">{IDENTITY.bio}</p>
                </div>
              </div>

              <div className="origin-actions-panel">
                <button type="button" className="origin-cta-btn" onClick={onNextWorld}>
                  <span>SCROLL TO TRAVEL</span>
                  <ArrowDown size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* WORLD 02 — THE THINKING DIMENSION */}
        {activeWorldIndex === 1 && (
          <motion.div key="thinking" className="story-frame story-thinking" {...fadeUp}>
            <div className="story-header-block">
              <span className="eyebrow">02 / THE THINKING DIMENSION</span>
              <h2 className="statement-title thinking-title">{IDENTITY.thinkingStatement}</h2>
              <p className="thinking-intro">{THINKING_INTRO}</p>
            </div>

            <div className="thinking-dock" data-lenis-prevent>
              <div className="thinking-tabs" role="tablist" aria-label="About Gagan">
                {(
                  [
                    { id: 'mindset', label: 'MINDSET' },
                    { id: 'strengths', label: 'STRENGTHS' },
                    { id: 'growth', label: 'GROWTH & WEAKNESSES' },
                    { id: 'drivers', label: 'WHAT DRIVES ME' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={thinkingTab === tab.id}
                    className={`thinking-tab-btn ${thinkingTab === tab.id ? 'is-active' : ''}`}
                    onClick={() => {
                      soundEngine.playTick(680, 0.035);
                      setThinkingTab(tab.id);
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {thinkingTab === 'mindset' && (
                  <motion.div
                    key="mindset"
                    className="thinking-panel"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                  >
                    <div className="pillars-strip">
                      {THINKING_PILLARS.map((p) => (
                        <div key={p.code} className="pillar-item">
                          <span className="mono pillar-code">{p.code}</span>
                          <h3>{p.title}</h3>
                          <p>{p.copy}</p>
                        </div>
                      ))}
                    </div>
                    <div className="thinking-snapshot">
                      {THINKING_SNAPSHOT.map((item) => (
                        <div key={item.label} className="snapshot-chip">
                          <span className="mono snapshot-label">{item.label}</span>
                          <span className="snapshot-val">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {thinkingTab === 'strengths' && (
                  <motion.div
                    key="strengths"
                    className="thinking-panel"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                  >
                    <div className="trait-grid">
                      {STRENGTHS.map((s) => (
                        <div key={s.code} className="trait-card trait-strength">
                          <span className="mono trait-code">{s.code} · STRENGTH</span>
                          <h3>{s.title}</h3>
                          <p>{s.copy}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {thinkingTab === 'growth' && (
                  <motion.div
                    key="growth"
                    className="thinking-panel"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                  >
                    <div className="trait-grid">
                      {WEAKNESSES.map((w) => (
                        <div key={w.code} className="trait-card trait-growth">
                          <span className="mono trait-code trait-code-warm">{w.code} · GROWTH EDGE</span>
                          <h3>{w.title}</h3>
                          <p>{w.copy}</p>
                          <span className="trait-counter">{w.counter}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {thinkingTab === 'drivers' && (
                  <motion.div
                    key="drivers"
                    className="thinking-panel"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                  >
                    <div className="trait-grid">
                      {DRIVERS.map((d) => (
                        <div key={d.code} className="trait-card trait-driver">
                          <span className="mono trait-code">{d.code} · PURPOSE</span>
                          <h3>{d.title}</h3>
                          <p>{d.copy}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* WORLD 03 — THE TECHNOLOGY REALM */}
        {activeWorldIndex === 2 && (
          <motion.div key="technology" className="story-frame story-tech" {...fadeUp}>
            <div className="story-col-left compact">
              <span className="eyebrow">03 / THE TECHNOLOGY REALM</span>
              <h2 className="section-title">Systems, Craft & Intelligence</h2>
              <p className="muted-copy">
                Select any orbiting 3D artifact — or pick a node below — to inspect the craft behind each dimension.
              </p>
              <div className="skill-selector-list" data-lenis-prevent>
                {SKILLS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`skill-pill ${selectedSkill?.id === s.id ? 'is-active' : ''}`}
                    onClick={() => {
                      soundEngine.playTick(700, 0.04);
                      onSelectSkill(selectedSkill?.id === s.id ? null : s);
                    }}
                  >
                    <span className="dot" style={{ background: s.accent }} />
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence>
              {selectedSkill && (
                <motion.aside
                  key={selectedSkill.id}
                  className="skill-inspector"
                  data-lenis-prevent
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="skill-inspector-head">
                    <span className="mono">{selectedSkill.code} · {selectedSkill.category}</span>
                    <button
                      type="button"
                      className="icon-btn-sm"
                      onClick={() => onSelectSkill(null)}
                      aria-label="Close skill details"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <h3>{selectedSkill.label}</h3>
                  <p>{selectedSkill.description}</p>
                  <div className="skill-artifacts">
                    {selectedSkill.artifacts.map((a) => (
                      <span key={a} className="artifact-tag">{a}</span>
                    ))}
                  </div>
                </motion.aside>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* WORLD 04 — THE CREATION CHAMBER */}
        {activeWorldIndex === 3 && (
          <motion.div key="creation" className="story-frame story-creation" {...fadeUp}>
            <div className="creation-top">
              <span className="eyebrow">04 / THE CREATION CHAMBER</span>
              <h2 className="section-title">Selected Monuments</h2>
              <p className="muted-copy">Click any floating monolith in the gallery — or choose below — to open the full dossier.</p>
            </div>

            <div className="project-dock">
              {PROJECTS.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  className="project-dock-item"
                  onClick={() => {
                    soundEngine.playTick(740, 0.05);
                    onSelectProject(project);
                  }}
                >
                  <span className="mono">0{idx + 1}</span>
                  <span className="project-dock-name">{project.title}</span>
                  <ArrowUpRight size={14} className="project-dock-arrow" />
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* WORLD 05 — THE NEXT DIMENSION */}
        {activeWorldIndex === 4 && (
          <motion.div key="next" className="story-frame story-next" {...fadeUp}>
            <div className="next-hero">
              <span className="eyebrow">05 / THE NEXT DIMENSION</span>
              <h2 className="statement-title next-statement">{IDENTITY.futureStatement}</h2>
              <p className="next-sub">
                Open to ambitious AI builds, creative engineering collaborations, and conversations that push past the ordinary.
              </p>
            </div>

            <div className="contact-strip">
              <button type="button" className="copy-email-btn" onClick={copyEmail}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'EMAIL COPIED' : IDENTITY.email}</span>
              </button>

              <div className="social-links-row">
                {IDENTITY.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target={s.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel={s.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="social-link-item"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </div>

            <footer className="universe-credit">
              <span>{IDENTITY.brand} · {IDENTITY.fullName}</span>
              <span>{IDENTITY.location}</span>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
