import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import type { ProjectItem } from '../data/universe';

interface ProjectDossierProps {
  project: ProjectItem | null;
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

            <div
              className="dossier-hero-visual"
              style={{
                background: `radial-gradient(circle at 30% 25%, ${project.palette[1]}33, transparent 58%), linear-gradient(155deg, ${project.palette[0]}, #060709)`,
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
            </div>

            <div className="dossier-footer">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-action"
                >
                  Launch Live Experience <ArrowUpRight size={16} />
                </a>
              ) : (
                <span className="dossier-note">
                  Public link will be published inside this monument upon release.
                </span>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-action"
                >
                  View Source <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
