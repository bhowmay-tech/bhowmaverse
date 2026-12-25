import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Cpu, Layers, Sparkles, Target, X } from 'lucide-react';

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}
import type { EcosystemProject } from '../data/projectsEcosystem';
import { ProjectThumb } from './ProjectThumb';

interface ProjectDossierProps {
  project: EcosystemProject | null;
  onClose: () => void;
}

export function ProjectDossier({ project, onClose }: ProjectDossierProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="dossier-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32 }}
          onClick={onClose}
        >
          <motion.aside
            className="dossier-panel"
            data-lenis-prevent
            initial={{ x: '100%', opacity: 0.4 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.4 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            aria-label={`${project.title} project dossier`}
          >
            <div className="dossier-top">
              <div>
                <span className="eyebrow">{project.code} · {project.year}</span>
                <span className="dossier-status">{project.status}</span>
              </div>
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close project dossier">
                <X size={18} />
              </button>
            </div>

            <div className="dossier-thumb-wrap">
              <ProjectThumb project={project} />
            </div>

            <div
              className="dossier-hero-visual"
              style={{
                background: `radial-gradient(circle at 30% 25%, ${project.palette[1]}2e, transparent 60%), linear-gradient(155deg, ${project.palette[0]}, #060709)`,
              }}
            >
              <span className="dossier-hero-cat">{project.category}</span>
              <h2 className="dossier-title">{project.title}</h2>
              <p className="dossier-tagline">{project.tagline}</p>
            </div>

            <div className="dossier-body">
              <section className="dossier-section">
                <h3>Overview</h3>
                <p>{project.description}</p>
              </section>

              {project.problem && (
                <section className="dossier-section">
                  <h3><Target size={14} /> Problem Statement</h3>
                  <p>{project.problem}</p>
                </section>
              )}

              {project.solution && (
                <section className="dossier-section">
                  <h3><Cpu size={14} /> Solution</h3>
                  <p>{project.solution}</p>
                </section>
              )}

              {project.architecture && (
                <section className="dossier-section">
                  <h3><Layers size={14} /> Architecture Overview</h3>
                  <p className="dossier-arch-box">{project.architecture}</p>
                </section>
              )}

              <section className="dossier-section">
                <h3>
                  <Sparkles size={14} /> Vision
                </h3>
                <p className="dossier-vision">{project.vision}</p>
              </section>

              <section className="dossier-section">
                <h3>Key Capabilities</h3>
                <ul className="dossier-list">
                  {project.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </section>

              <section className="dossier-section">
                <h3>Technologies & Craft</h3>
                <div className="dossier-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tag-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {project.externalApiOptional && (
                <p className="dossier-env-note">
                  Runs out-of-the-box in local algorithmic demo mode. Optional external AI API keys are read via <code>AI_API_KEY</code> environment variable.
                </p>
              )}
            </div>

            <div className="dossier-footer">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-action"
                >
                  <GitHubIcon size={16} /> View GitHub Repository <ArrowUpRight size={15} />
                </a>
              )}
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-action"
                >
                  Live Demo <ArrowUpRight size={15} />
                </a>
              ) : (
                !project.githubUrl && (
                  <span className="dossier-note">
                    Public link will be published inside this monument upon release.
                  </span>
                )
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
