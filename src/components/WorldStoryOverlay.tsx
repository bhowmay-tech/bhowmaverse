import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpDown, ArrowUpRight, Check, ChevronDown, Copy, LayoutGrid, List, Rows3, Search, X } from 'lucide-react';
import {
  DRIVERS,
  IDENTITY,
  SKILLS,
  STRENGTHS,
  THINKING_INTRO,
  THINKING_PILLARS,
  THINKING_SNAPSHOT,
  WEAKNESSES,
  type SkillNode,
} from '../data/universe';
import {
  AI_LABS_PROJECTS,
  ALL_ECOSYSTEM_PROJECTS,
  ECOSYSTEM_STATS,
  FEATURED_ECOSYSTEM,
  MAJOR_PROJECTS,
  MINOR_PROJECTS,
  type EcosystemProject,
  type ProjectTier,
} from '../data/projectsEcosystem';
import { GitHubIcon, ProjectThumb } from './ProjectThumb';
import { soundEngine } from '../audio/soundEngine';

interface WorldStoryOverlayProps {
  entered: boolean;
  activeWorldIndex: number;
  progress: number;
  selectedSkill: SkillNode | null;
  onSelectSkill: (skill: SkillNode | null) => void;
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
  onNextWorld,
}: WorldStoryOverlayProps) {
  const [copied, setCopied] = useState(false);
  const [thinkingTab, setThinkingTab] = useState<'mindset' | 'strengths' | 'growth' | 'drivers'>('mindset');
  const [projTier, setProjTier] = useState<'all' | ProjectTier>('all');
  const [projSort, setProjSort] = useState<'default' | 'live' | 'az' | 'za' | 'category'>('default');
  const [projLayout, setProjLayout] = useState<'grid' | 'compact' | 'list'>('grid');
  const [projQuery, setProjQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    soundEngine.playTick(700, 0.035);
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const tierSections = useMemo(() => {
    const q = projQuery.trim().toLowerCase();
    const match = (p: EcosystemProject) => {
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        (p.repoName || '').toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    };
    const isLive = (p: EcosystemProject) => (p.liveUrl ? 2 : p.githubUrl ? 1 : 0);
    const numVal = (p: EcosystemProject) => parseInt(p.number, 10) || 0;
    const sorter = (a: EcosystemProject, b: EcosystemProject) => {
      switch (projSort) {
        case 'live':
          return isLive(b) - isLive(a) || a.title.localeCompare(b.title);
        case 'az':
          return a.title.localeCompare(b.title);
        case 'za':
          return b.title.localeCompare(a.title);
        case 'category':
          return a.category.localeCompare(b.category) || a.title.localeCompare(b.title);
        default:
          return numVal(a) - numVal(b);
      }
    };

    const allTiers = [
      {
        id: 'featured' as const,
        kicker: 'TIER 01 · TOP',
        title: 'FLAGSHIP CREATIONS',
        subtitle: 'Signature launches, live products, and defining builds.',
        count: ECOSYSTEM_STATS.featuredCount,
        items: FEATURED_ECOSYSTEM.filter(match).sort(sorter),
      },
      {
        id: 'major' as const,
        kicker: 'TIER 02 · MIDDLE',
        title: 'MAJOR PROJECTS',
        subtitle: 'End-to-end AI platforms, architectures, and simulation engines.',
        count: ECOSYSTEM_STATS.majorCount,
        items: MAJOR_PROJECTS.filter(match).sort(sorter),
      },
      {
        id: 'minor' as const,
        kicker: 'TIER 03 · FOUNDATION',
        title: 'MINOR PROJECTS',
        subtitle: 'Focused engineering tools, NLP pipelines, and computer vision MVPs.',
        count: ECOSYSTEM_STATS.minorCount,
        items: MINOR_PROJECTS.filter(match).sort(sorter),
      },
      {
        id: 'labs' as const,
        kicker: 'TIER 04 · AI LABS (UNIFIED PORTAL)',
        title: 'GAP-CLOSING AI & CS LABS',
        subtitle: '8 new working apps in bhowmaverse-ai-labs covering XAI, MLOps, Security, Deepfake CV, DevOps, RL, IoT & Web3.',
        count: ECOSYSTEM_STATS.labsCount,
        items: AI_LABS_PROJECTS.filter(match).sort(sorter),
      },
    ];

    return projTier === 'all'
      ? allTiers.filter((t) => t.items.length > 0)
      : allTiers.filter((t) => (projTier === 'major' ? t.id === 'major' || t.id === 'labs' : t.id === projTier) && t.items.length > 0);
  }, [projTier, projQuery, projSort]);

  const scrollToAllProjects = () => {
    soundEngine.playTick(760, 0.045);
    const el = document.getElementById('creation-all-projects');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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

        {/* WORLD 04 — THE CREATION CHAMBER (Open 3D Hero + Flagship Dock First, Full Aligned Archive Flowing Below) */}
        {activeWorldIndex === 3 && (
          <motion.div
            key="creation"
            className="story-frame story-creation-open story-chamber-flow"
            data-lenis-prevent
            {...fadeUp}
          >
            {/* FIRST FOLD: Live 3D Chamber Fully Visible + Flagship Monument Cards at Bottom */}
            <section className="chamber-hero-fold">
              <header className="chamber-hero-top">
                <div className="creation-head-left">
                  <span className="eyebrow">04 / THE CREATION CHAMBER</span>
                  <h2 className="section-title archive-hero-heading">THE ARCHIVE OF CREATION</h2>
                  <p className="archive-hero-quote">“Ideas transformed into intelligence, systems and experiences.”</p>
                </div>
                <div className="creation-stats-row">
                  <span className="creation-stat-pill"><strong>{ECOSYSTEM_STATS.totalNew}</strong> PROJECTS</span>
                  <span className="creation-stat-pill stat-minor"><strong>{ECOSYSTEM_STATS.minorCount}</strong> MINOR</span>
                  <span className="creation-stat-pill stat-major"><strong>{ECOSYSTEM_STATS.majorCount}</strong> MAJOR</span>
                  <span className="creation-stat-pill"><strong>{ECOSYSTEM_STATS.featuredCount}</strong> FLAGSHIP</span>
                </div>
              </header>

              {/* Center stays completely open to showcase the 3D monuments */}
              <div className="chamber-open-window" aria-hidden="true" />

              <div className="chamber-flagship-stage">
                <div className="chamber-flagship-label">
                  <span className="mono">FLAGSHIP CREATIONS</span>
                  <button type="button" className="chamber-scroll-cue" onClick={scrollToAllProjects}>
                    <span>ALL {ALL_ECOSYSTEM_PROJECTS.length} PROJECTS</span>
                    <ArrowDown size={13} />
                  </button>
                </div>

                <div className="chamber-flagship-dock">
                  {FEATURED_ECOSYSTEM.map((project, idx) => (
                    <article key={project.id} className="flagship-monument-card">
                      <button
                        type="button"
                        className="flagship-monument-hit"
                        onClick={() => {
                          setProjTier('all');
                          setExpandedId(project.id);
                          scrollToAllProjects();
                        }}
                      >
                        <div className="flagship-card-head">
                          <span className="mono flagship-num">0{idx + 1} · {project.category}</span>
                          {project.liveUrl && (
                            <span className="flagship-live-dot" title="Live Demo Available" />
                          )}
                        </div>
                        <h3 className="flagship-card-title">{project.title}</h3>
                        <p className="flagship-card-desc">{project.tagline}</p>
                        <div className="flagship-card-foot">
                          <div className="flagship-tech-mini">
                            {project.technologies.slice(0, 2).map((t) => (
                              <span key={t} className="flagship-mini-tag">{t}</span>
                            ))}
                          </div>
                          <ArrowUpRight size={14} className="flagship-arrow" />
                        </div>
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flagship-live-badge"
                          aria-label={`Open ${project.title} live demo`}
                        >
                          LIVE <ArrowUpRight size={10} />
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* SECOND FOLD — GRAND 3-TIER CHAMBER: FLAGSHIP (TOP) → MAJOR (MIDDLE) → MINOR (LAST) */}
            <div id="creation-all-projects" className="chamber-collection-band chamber-grand-band">
              <div className="open-archive-inner chamber-grand-inner">
                <div className="chamber-collection-head">
                  <div>
                    <span className="eyebrow">GRAND CREATION CHAMBER</span>
                    <h3 className="chamber-collection-title">Flagship · Major · Minor</h3>
                  </div>
                  <span className="mono chamber-collection-count">
                    {ECOSYSTEM_STATS.featuredCount} FLAGSHIP · {ECOSYSTEM_STATS.majorCount} MAJOR · {ECOSYSTEM_STATS.minorCount} MINOR · {ECOSYSTEM_STATS.labsCount} LABS
                  </span>
                </div>

                {/* Unified Sticky Filter + Sort + Alignment Bar */}
                <div className="open-toolbar chamber-toolbar">
                  <div className="inline-tabs" role="tablist" aria-label="Filter projects by tier">
                    {(
                      [
                        { id: 'all', label: `ALL (${ALL_ECOSYSTEM_PROJECTS.length})` },
                        { id: 'featured', label: `FLAGSHIP (${ECOSYSTEM_STATS.featuredCount})` },
                        { id: 'major', label: `MAJOR (${ECOSYSTEM_STATS.majorCount})` },
                        { id: 'minor', label: `MINOR (${ECOSYSTEM_STATS.minorCount})` },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        role="tab"
                        aria-selected={projTier === t.id}
                        className={`inline-tab ${projTier === t.id ? 'is-active' : ''}`}
                        onClick={() => {
                          soundEngine.playTick(680, 0.035);
                          setProjTier(t.id);
                        }}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  <div className="inline-controls-right">
                    <div className="inline-search-wrap">
                      <Search size={13} className="inline-search-icon" />
                      <input
                        type="search"
                        className="inline-search"
                        value={projQuery}
                        onChange={(e) => setProjQuery(e.target.value)}
                        placeholder="Search projects or tech..."
                        aria-label="Search projects"
                      />
                    </div>

                    <label className="inline-sort-wrap" aria-label="Sort projects">
                      <ArrowUpDown size={13} className="inline-sort-icon" />
                      <select
                        className="inline-sort"
                        value={projSort}
                        onChange={(e) => {
                          soundEngine.playTick(660, 0.03);
                          setProjSort(e.target.value as typeof projSort);
                        }}
                      >
                        <option value="default">Sort: # Order</option>
                        <option value="live">Sort: Live / Published</option>
                        <option value="az">Sort: A → Z</option>
                        <option value="za">Sort: Z → A</option>
                        <option value="category">Sort: Category</option>
                      </select>
                    </label>

                    <div className="layout-toggle" role="group" aria-label="Project layout alignment">
                      <button
                        type="button"
                        className={`layout-btn ${projLayout === 'grid' ? 'is-active' : ''}`}
                        onClick={() => { soundEngine.playTick(640, 0.03); setProjLayout('grid'); }}
                        title="Grid view"
                        aria-label="Grid view"
                      >
                        <LayoutGrid size={14} />
                      </button>
                      <button
                        type="button"
                        className={`layout-btn ${projLayout === 'compact' ? 'is-active' : ''}`}
                        onClick={() => { soundEngine.playTick(640, 0.03); setProjLayout('compact'); }}
                        title="Compact matrix"
                        aria-label="Compact matrix view"
                      >
                        <Rows3 size={14} />
                      </button>
                      <button
                        type="button"
                        className={`layout-btn ${projLayout === 'list' ? 'is-active' : ''}`}
                        onClick={() => { soundEngine.playTick(640, 0.03); setProjLayout('list'); }}
                        title="Aligned list view"
                        aria-label="Aligned list view"
                      >
                        <List size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Ordered Grand Tiers: FLAGSHIP (Top) → MAJOR (Middle) → MINOR (Last) */}
                {tierSections.length === 0 ? (
                  <div className="inline-empty">
                    No matching projects found.{' '}
                    <button type="button" className="inline-reset-link" onClick={() => { setProjTier('all'); setProjQuery(''); setProjSort('default'); }}>
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="chamber-tier-stack">
                    {tierSections.map((tier) => (
                      <section key={tier.id} className={`chamber-tier-band tier-band-${tier.id}`}>
                        <header className="chamber-tier-head">
                          <div>
                            <span className="mono chamber-tier-kicker">{tier.kicker}</span>
                            <h4 className="chamber-tier-title">{tier.title}</h4>
                            <p className="chamber-tier-sub">{tier.subtitle}</p>
                          </div>
                          <span className="chamber-tier-count">
                            <strong>{tier.items.length}</strong> / {tier.count}
                          </span>
                        </header>

                        {projLayout === 'list' ? (
                          <div className="inline-list">
                            <div className="inline-list-head mono">
                              <span>#</span>
                              <span>PROJECT</span>
                              <span>TIER</span>
                              <span>CATEGORY</span>
                              <span>STACK</span>
                              <span>STATUS</span>
                              <span>LINKS</span>
                            </div>
                            {tier.items.map((project, idx) => {
                              const isOpen = expandedId === project.id;
                              return (
                                <div key={project.id} className={`open-list-item tier-row-${project.tier}`}>
                                  <div className="inline-list-row">
                                    <span className="mono row-num">{String(idx + 1).padStart(2, '0')}</span>
                                    <button type="button" className="row-title-btn" onClick={() => toggleExpand(project.id)}>
                                      <span className="row-title">{project.title}</span>
                                      <span className="row-sub">{project.tagline}</span>
                                    </button>
                                    <span className={`row-tier tier-${project.tier}`}>{project.tier.toUpperCase()}</span>
                                    <span className="row-cat">{project.category}</span>
                                    <span className="row-stack">{project.technologies.slice(0, 2).join(' · ')}</span>
                                    <span className={`row-status ${project.githubUrl || project.liveUrl ? 'is-live' : ''}`}>
                                      {project.githubUrl ? 'Published' : project.liveUrl ? 'Live' : 'Pending'}
                                    </span>
                                    <div className="row-links">
                                      {project.githubUrl && (
                                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="arch-icon-link" title="GitHub Repository">
                                          <GitHubIcon size={13} />
                                        </a>
                                      )}
                                      {project.liveUrl && (
                                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="arch-live-link">
                                          LIVE <ArrowUpRight size={11} />
                                        </a>
                                      )}
                                      <button
                                        type="button"
                                        className={`arch-icon-link ${isOpen ? 'is-expanded' : ''}`}
                                        onClick={() => toggleExpand(project.id)}
                                        aria-label={isOpen ? 'Collapse details' : 'Expand details'}
                                      >
                                        <ChevronDown size={14} className={isOpen ? 'chev-up' : ''} />
                                      </button>
                                    </div>
                                  </div>
                                  {isOpen && (
                                    <div className="inline-expand-body">
                                      <p><strong>Overview:</strong> {project.description}</p>
                                      {project.problem && <p><strong>Problem:</strong> {project.problem}</p>}
                                      {project.solution && <p><strong>Solution:</strong> {project.solution}</p>}
                                      {project.architecture && <p className="inline-expand-arch">{project.architecture}</p>}
                                      <div className="arch-card-tags">
                                        {project.technologies.map((t) => <span key={t} className="arch-tag">{t}</span>)}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        ) : projLayout === 'compact' ? (
                          <div className="inline-compact-grid unified-compact-grid">
                            {tier.items.map((project, idx) => {
                              const isOpen = expandedId === project.id;
                              return (
                                <article key={project.id} className={`compact-tile arch-card-${project.tier} ${isOpen ? 'is-expanded' : ''}`}>
                                  <button type="button" className="compact-tile-hit" onClick={() => toggleExpand(project.id)}>
                                    <div className="compact-tile-top">
                                      <span className="mono arch-num">{String(idx + 1).padStart(2, '0')} · {project.tier.toUpperCase()}</span>
                                      <span className={`compact-dot ${project.githubUrl || project.liveUrl ? 'is-live' : ''}`} title={project.status} />
                                    </div>
                                    <h4 className="compact-tile-title">{project.title}</h4>
                                    <span className="compact-tile-cat">{project.category}</span>
                                    <div className="compact-tile-tags">
                                      {project.technologies.slice(0, 2).map((t) => <span key={t} className="arch-tag">{t}</span>)}
                                    </div>
                                  </button>
                                  {isOpen && (
                                    <div className="inline-expand-body compact-expand">
                                      <p>{project.description}</p>
                                      {project.architecture && <p className="inline-expand-arch">{project.architecture}</p>}
                                    </div>
                                  )}
                                  <div className="compact-tile-foot">
                                    <button type="button" className="arch-inspect-btn" onClick={() => toggleExpand(project.id)}>
                                      <span>{isOpen ? 'Hide' : 'Details'}</span>
                                      <ChevronDown size={12} className={isOpen ? 'chev-up' : ''} />
                                    </button>
                                    <div className="arch-links-right">
                                      {project.githubUrl && (
                                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="arch-icon-link" title="GitHub Repository">
                                          <GitHubIcon size={12} />
                                        </a>
                                      )}
                                      {project.liveUrl && (
                                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="arch-live-link">LIVE</a>
                                      )}
                                    </div>
                                  </div>
                                </article>
                              );
                            })}
                          </div>
                        ) : (
                          <div className={tier.id === 'featured' ? 'chamber-tier-flagship-grid' : tier.id === 'major' ? 'chamber-tier-major-grid' : 'chamber-tier-minor-grid'}>
                            {tier.items.map((project, idx) => {
                              const isOpen = expandedId === project.id;
                              return (
                                <article key={project.id} className={`arch-card arch-card-${project.tier} ${tier.id === 'featured' ? 'card-grand-featured' : tier.id === 'major' ? 'card-grand-major' : 'card-grand-minor'} ${isOpen ? 'is-expanded' : ''}`}>
                                  <button type="button" className="arch-card-hit" onClick={() => toggleExpand(project.id)}>
                                    <ProjectThumb project={project} />
                                    <div className="arch-card-body">
                                      <div className="arch-card-meta">
                                        <span className="mono arch-num">{String(idx + 1).padStart(2, '0')} · {project.category}</span>
                                        <span className={`arch-status ${project.githubUrl || project.liveUrl ? 'is-live' : ''}`}>
                                          {project.githubUrl ? 'Published' : project.liveUrl ? 'Live' : 'Pending'}
                                        </span>
                                      </div>
                                      <h4 className="arch-card-title">{project.title}</h4>
                                      <p className="arch-card-desc">{project.tagline}</p>
                                      <div className="arch-card-tags">
                                        {project.technologies.slice(0, 3).map((t) => <span key={t} className="arch-tag">{t}</span>)}
                                      </div>
                                    </div>
                                  </button>
                                  {isOpen && (
                                    <div className="inline-expand-body">
                                      <p><strong>Overview:</strong> {project.description}</p>
                                      {project.problem && <p><strong>Problem:</strong> {project.problem}</p>}
                                      {project.solution && <p><strong>Solution:</strong> {project.solution}</p>}
                                      {project.architecture && <p className="inline-expand-arch">{project.architecture}</p>}
                                      <ul className="inline-expand-list">
                                        {project.features.map((f) => <li key={f}>{f}</li>)}
                                      </ul>
                                    </div>
                                  )}
                                  <div className="arch-card-actions">
                                    <button type="button" className="arch-inspect-btn" onClick={() => toggleExpand(project.id)}>
                                      <span>{isOpen ? 'Hide Details' : 'Read Details'}</span>
                                      <ChevronDown size={13} className={isOpen ? 'chev-up' : ''} />
                                    </button>
                                    <div className="arch-links-right">
                                      {project.githubUrl && (
                                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="arch-icon-link" title="View GitHub Repository">
                                          <GitHubIcon size={14} />
                                        </a>
                                      )}
                                      {project.liveUrl && (
                                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="arch-live-link">
                                          LIVE <ArrowUpRight size={12} />
                                        </a>
                                      )}
                                    </div>
                                  </div>
                                </article>
                              );
                            })}
                          </div>
                        )}
                      </section>
                    ))}
                  </div>
                )}

                <footer className="open-archive-footer">
                  <span className="mono">
                    {ECOSYSTEM_STATS.featuredCount} FLAGSHIP · {ECOSYSTEM_STATS.majorCount} MAJOR · {ECOSYSTEM_STATS.minorCount} MINOR · {ECOSYSTEM_STATS.labsCount} LABS · TOTAL {ALL_ECOSYSTEM_PROJECTS.length}
                  </span>
                  <button type="button" className="origin-cta-btn" onClick={onNextWorld}>
                    <span>CONTINUE TO NEXT DIMENSION</span>
                    <ArrowDown size={14} />
                  </button>
                </footer>
              </div>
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
