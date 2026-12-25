import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';

function GitHubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}
import {
  ALL_ECOSYSTEM_PROJECTS,
  ECOSYSTEM_STATS,
  type EcosystemProject,
  type ProjectTier,
} from '../data/projectsEcosystem';
import { ProjectThumb } from './ProjectThumb';
import { soundEngine } from '../audio/soundEngine';

interface ArchiveOverlayProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: EcosystemProject) => void;
}

function AnimatedCount({ target, active }: { target: number; active: boolean }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) {
      setVal(0);
      return;
    }
    let frame = 0;
    const steps = 22;
    const id = window.setInterval(() => {
      frame++;
      const eased = 1 - Math.pow(1 - frame / steps, 3);
      setVal(Math.round(target * eased));
      if (frame >= steps) window.clearInterval(id);
    }, 28);
    return () => window.clearInterval(id);
  }, [target, active]);
  return <span>{val}</span>;
}

export function ArchiveOverlay({ open, onClose, onSelectProject }: ArchiveOverlayProps) {
  const [tier, setTier] = useState<'all' | ProjectTier>('all');
  const [query, setQuery] = useState('');
  const [techFilter, setTechFilter] = useState('All');

  const topTechs = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of ALL_ECOSYSTEM_PROJECTS) {
      for (const t of p.technologies) counts.set(t, (counts.get(t) || 0) + 1);
    }
    return ['All', ...[...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([t]) => t)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ECOSYSTEM_PROJECTS.filter((p) => {
      if (tier !== 'all' && p.tier !== tier) return false;
      if (techFilter !== 'All' && !p.technologies.includes(techFilter)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        (p.repoName || '').toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [tier, query, techFilter]);

  const reset = () => {
    setTier('all');
    setQuery('');
    setTechFilter('All');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          className="archive-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          aria-label="The Archive of Creation"
        >
          <motion.div
            className="archive-shell"
            data-lenis-prevent
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 22, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Header */}
            <header className="archive-header">
              <div>
                <span className="eyebrow">04 / THE CREATION CHAMBER · MUSEUM</span>
                <h2 className="archive-title">THE ARCHIVE OF CREATION</h2>
                <p className="archive-sub">
                  “Ideas transformed into intelligence, systems and experiences.”
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={onClose}
                aria-label="Close Archive of Creation"
              >
                <X size={20} />
              </button>
            </header>

            {/* Animated Counters */}
            <div className="archive-counters">
              <div className="archive-counter-card">
                <span className="counter-num"><AnimatedCount target={ECOSYSTEM_STATS.totalNew} active={open} /></span>
                <span className="mono counter-lbl">NEW REPOSITORIES</span>
              </div>
              <div className="archive-counter-card">
                <span className="counter-num counter-minor"><AnimatedCount target={ECOSYSTEM_STATS.minorCount} active={open} /></span>
                <span className="mono counter-lbl">MINOR PROJECTS</span>
              </div>
              <div className="archive-counter-card">
                <span className="counter-num counter-major"><AnimatedCount target={ECOSYSTEM_STATS.majorCount} active={open} /></span>
                <span className="mono counter-lbl">MAJOR PROJECTS</span>
              </div>
              <div className="archive-counter-card">
                <span className="counter-num"><AnimatedCount target={ECOSYSTEM_STATS.featuredCount} active={open} /></span>
                <span className="mono counter-lbl">FLAGSHIP CREATIONS</span>
              </div>
            </div>

            {/* Category Switcher + Search + Tech Filter */}
            <div className="archive-toolbar">
              <div className="archive-tabs" role="tablist" aria-label="Project categories">
                {(
                  [
                    { id: 'all', label: `ALL (${ALL_ECOSYSTEM_PROJECTS.length})` },
                    { id: 'major', label: `MAJOR (${ECOSYSTEM_STATS.majorCount})` },
                    { id: 'minor', label: `MINOR (${ECOSYSTEM_STATS.minorCount})` },
                    { id: 'featured', label: `FLAGSHIP (${ECOSYSTEM_STATS.featuredCount})` },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={tier === t.id}
                    className={`archive-tab ${tier === t.id ? 'is-active' : ''}`}
                    onClick={() => {
                      soundEngine.playTick(680, 0.035);
                      setTier(t.id);
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="archive-search-wrap">
                <Search size={15} className="archive-search-icon" />
                <input
                  type="search"
                  className="archive-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects, categories, tech or repo..."
                  aria-label="Search projects"
                />
              </div>
            </div>

            <div className="archive-tech-chips">
              {topTechs.map((tech) => (
                <button
                  key={tech}
                  type="button"
                  className={`archive-chip ${techFilter === tech ? 'is-active' : ''}`}
                  onClick={() => {
                    soundEngine.playTick(620, 0.025);
                    setTechFilter(tech);
                  }}
                >
                  {tech}
                </button>
              ))}
            </div>

            {/* Perfectly Aligned Responsive Card Grid */}
            {filtered.length === 0 ? (
              <div className="archive-empty">
                <p>No projects match your current search or filter.</p>
                <button type="button" className="archive-reset-btn" onClick={reset}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <motion.div layout className="archive-grid">
                {filtered.map((project) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28 }}
                    className={`arch-card arch-card-${project.tier}`}
                  >
                    <button
                      type="button"
                      className="arch-card-hit"
                      onClick={() => {
                        soundEngine.playTick(740, 0.045);
                        onSelectProject(project);
                      }}
                    >
                      <ProjectThumb project={project} />
                      <div className="arch-card-body">
                        <div className="arch-card-meta">
                          <span className="mono arch-num">{project.number} · {project.category}</span>
                          <span className="arch-status">{project.status}</span>
                        </div>
                        <h3 className="arch-card-title">{project.title}</h3>
                        <p className="arch-card-desc">{project.tagline}</p>
                        <div className="arch-card-tags">
                          {project.technologies.slice(0, 3).map((t) => (
                            <span key={t} className="arch-tag">{t}</span>
                          ))}
                        </div>
                      </div>
                    </button>

                    <div className="arch-card-actions">
                      <button
                        type="button"
                        className="arch-inspect-btn"
                        onClick={() => {
                          soundEngine.playTick(740, 0.045);
                          onSelectProject(project);
                        }}
                      >
                        <span>Inspect Dossier</span>
                        <ArrowUpRight size={13} />
                      </button>

                      <div className="arch-links-right">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="arch-icon-link"
                            title="View GitHub Repository"
                            aria-label={`Open ${project.title} on GitHub`}
                          >
                            <GitHubIcon size={14} />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="arch-live-link"
                          >
                            LIVE <ArrowUpRight size={12} />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            )}
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
