import type { EcosystemProject } from '../data/projectsEcosystem';

export function GitHubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

/** Unique, zero-latency procedural SVG thumbnail tailored to every project's palette & motif */
export function ProjectThumb({ project }: { project: EcosystemProject }) {
  const [bg, accent, accent2] = project.palette;
  const motif = project.motif;

  return (
    <div className="arch-thumb" style={{ background: `linear-gradient(145deg, ${bg}, #06080d)` }}>
      <svg viewBox="0 0 360 190" className="arch-thumb-svg" aria-hidden="true">
        <defs>
          <radialGradient id={`g-${project.id}`} cx="74%" cy="46%" r="58%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="190" fill={`url(#g-${project.id})`} />
        <rect x="10" y="10" width="340" height="170" rx="6" fill="none" stroke="rgba(242,240,235,0.09)" />

        {motif === 'bars' &&
          [34, 58, 44, 78, 62, 92, 70, 108, 82].map((h, i) => (
            <rect
              key={i}
              x={152 + i * 21}
              y={148 - h}
              width="12"
              height={h}
              rx="2"
              fill={i % 2 === 0 ? accent : accent2}
              opacity={0.35 + (i % 4) * 0.16}
            />
          ))}

        {motif === 'nodes' && (
          <g>
            <circle cx="268" cy="95" r="56" fill="none" stroke={accent} strokeOpacity="0.26" />
            <circle cx="268" cy="95" r="34" fill="none" stroke={accent2} strokeOpacity="0.4" strokeDasharray="4 5" />
            <line x1="224" y1="62" x2="312" y2="128" stroke={accent} strokeOpacity="0.42" />
            <line x1="224" y1="128" x2="312" y2="62" stroke={accent2} strokeOpacity="0.42" />
            <circle cx="224" cy="62" r="5" fill={accent} />
            <circle cx="312" cy="128" r="5" fill={accent2} />
            <circle cx="224" cy="128" r="4" fill={accent2} />
            <circle cx="312" cy="62" r="4" fill={accent} />
            <circle cx="268" cy="95" r="10" fill={accent} opacity="0.9" />
          </g>
        )}

        {motif === 'wave' && (
          <g>
            <path d="M135 128 Q185 42 230 96 T335 72" fill="none" stroke={accent} strokeWidth="2.8" />
            <path d="M135 144 Q190 88 238 122 T335 104" fill="none" stroke={accent2} strokeWidth="1.8" opacity="0.6" />
            <circle cx="230" cy="96" r="4.5" fill="#fff" />
            <circle cx="290" cy="84" r="4.5" fill={accent} />
          </g>
        )}

        {motif === 'doc' && (
          <g>
            <rect x="208" y="34" width="114" height="122" rx="8" fill="rgba(255,255,255,0.03)" stroke={accent} strokeOpacity="0.42" />
            <rect x="224" y="54" width="60" height="7" rx="3" fill={accent} opacity="0.88" />
            <rect x="224" y="72" width="82" height="4" rx="2" fill="rgba(242,240,235,0.28)" />
            <rect x="224" y="84" width="70" height="4" rx="2" fill="rgba(242,240,235,0.18)" />
            <rect x="224" y="102" width="38" height="34" rx="4" fill={accent2} fillOpacity="0.22" stroke={accent2} strokeOpacity="0.5" />
            <rect x="270" y="102" width="36" height="34" rx="4" fill={accent} fillOpacity="0.18" stroke={accent} strokeOpacity="0.5" />
          </g>
        )}

        {motif === 'shield' && (
          <g>
            <path d="M268 38 L314 56 L306 112 Q296 140 268 154 Q240 140 230 112 L222 56 Z" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="2" />
            <path d="M254 96 L264 106 L284 82" fill="none" stroke={accent2} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {motif === 'grid' && (
          <g>
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={206 + c * 36}
                  y={42 + r * 36}
                  width="28"
                  height="28"
                  rx="4"
                  fill={(r + c) % 2 === 0 ? accent : accent2}
                  fillOpacity={(r + c) % 3 === 0 ? 0.45 : 0.16}
                  stroke={accent}
                  strokeOpacity="0.28"
                />
              ))
            )}
          </g>
        )}

        {motif === 'orbit' && (
          <g>
            <ellipse cx="266" cy="95" rx="64" ry="28" fill="none" stroke={accent} strokeOpacity="0.48" transform="rotate(-18 266 95)" />
            <ellipse cx="266" cy="95" rx="48" ry="22" fill="none" stroke={accent2} strokeOpacity="0.42" transform="rotate(24 266 95)" />
            <circle cx="266" cy="95" r="14" fill={accent} opacity="0.88" />
          </g>
        )}

        <text x="24" y="42" fill={accent} fontFamily="monospace" fontSize="11" letterSpacing="2">
          {project.code}
        </text>
        <text x="24" y="156" fill="rgba(242,240,235,0.52)" fontFamily="monospace" fontSize="9.5" letterSpacing="1.6">
          {project.category.toUpperCase()}
        </text>
      </svg>

      <span className={`arch-tier-badge tier-${project.tier}`}>
        {project.tier === 'major' ? 'MAJOR' : project.tier === 'minor' ? 'MINOR' : 'FLAGSHIP'}
      </span>
    </div>
  );
}
