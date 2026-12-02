import { useState, useEffect } from 'react'
import {
  ArrowUpRight,
  Trophy,
  Gamepad2,
  X,
  CheckCircle2,
  Github,
  Sparkles,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

function ProjectArtwork({ id }) {
  if (id === 'quantum-parkour') {
    return (
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-950 border-b border-slate-800/80">
        <svg
          viewBox="0 0 600 260"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="qp-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#082f49" />
              <stop offset="55%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
            <linearGradient id="qp-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>
          <rect width="600" height="260" fill="url(#qp-bg)" />
          {/* Perspective grid lines */}
          <g stroke="#22d3ee" strokeOpacity="0.14" strokeWidth="1">
            <line x1="0" y1="210" x2="600" y2="210" />
            <line x1="0" y1="235" x2="600" y2="235" />
            <line x1="80" y1="260" x2="260" y2="140" />
            <line x1="200" y1="260" x2="310" y2="140" />
            <line x1="340" y1="260" x2="360" y2="140" />
            <line x1="480" y1="260" x2="410" y2="140" />
          </g>
          {/* Floating Parkour Platforms */}
          <g>
            <polygon points="70,190 170,170 205,186 105,206" fill="#0e7490" fillOpacity="0.7" stroke="#22d3ee" strokeWidth="1.5" />
            <polygon points="215,152 325,132 360,148 250,168" fill="#155e75" fillOpacity="0.85" stroke="#22d3ee" strokeWidth="1.5" />
            <polygon points="365,112 490,88 525,104 400,128" fill="#312e81" fillOpacity="0.85" stroke="#818cf8" strokeWidth="1.5" />
          </g>
          {/* Quantum Jump Arc */}
          <path
            d="M 135 178 Q 200 95 280 140 Q 345 65 445 96"
            fill="none"
            stroke="url(#qp-line)"
            strokeWidth="3"
            strokeDasharray="6 6"
          />
          <circle cx="135" cy="178" r="5" fill="#22d3ee" />
          <circle cx="280" cy="140" r="5" fill="#38bdf8" />
          <circle cx="445" cy="96" r="7" fill="#a5b4fc" />
          <circle cx="445" cy="96" r="15" fill="none" stroke="#818cf8" strokeOpacity="0.5" strokeWidth="1.5" />
        </svg>
        <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur border border-cyan-400/35 font-mono text-[11px] font-semibold text-cyan-300">
          <Gamepad2 className="w-3.5 h-3.5" />
          UNITY ENGINE
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-950 border-b border-slate-800/80">
      <svg
        viewBox="0 0 600 260"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="qj-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>
        </defs>
        <rect width="600" height="260" fill="url(#qj-bg)" />
        {/* Quantum Orbital Rings */}
        <g transform="translate(300 130)" fill="none" stroke="#818cf8" strokeOpacity="0.4" strokeWidth="1.5">
          <ellipse rx="155" ry="52" transform="rotate(-18)" />
          <ellipse rx="155" ry="52" transform="rotate(18)" stroke="#22d3ee" strokeOpacity="0.45" />
          <ellipse rx="110" ry="110" strokeDasharray="4 8" strokeOpacity="0.25" />
        </g>
        {/* Center Rank Emblem */}
        <g transform="translate(300 130)">
          <circle r="44" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
          <text
            y="6"
            textAnchor="middle"
            fill="#f8fafc"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            fontSize="26"
          >
            #4
          </text>
          <text
            y="24"
            textAnchor="middle"
            fill="#94a3b8"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            OF 14
          </text>
        </g>
        <circle cx="152" cy="86" r="4" fill="#22d3ee" />
        <circle cx="448" cy="176" r="4" fill="#818cf8" />
        <circle cx="430" cy="78" r="3" fill="#38bdf8" />
      </svg>
      <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur border border-indigo-400/35 font-mono text-[11px] font-semibold text-indigo-300">
        <Trophy className="w-3.5 h-3.5 text-amber-400" />
        QJAM 2026 • TOP 4
      </div>
    </div>
  )
}

export default function Projects({ t }) {
  const { projects } = t
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return (
    <section id="projects" className="py-20 sm:py-24 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-cyan-600 dark:text-cyan-400">
            {projects.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {projects.title}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            {projects.subtitle}
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid md:grid-cols-2 gap-7">
          {projects.items.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition-all hover:-translate-y-1 shadow-sm"
            >
              <ProjectArtwork id={project.id} />

              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-cyan-600 dark:text-cyan-400">
                    {project.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                    {project.badge}
                  </span>
                </div>

                <h3 className="mt-2.5 text-2xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                  {project.summary}
                </p>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md font-mono text-xs bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-500 transition-colors cursor-pointer"
                  >
                    <span>{projects.viewDetails}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* GitHub Future Projects Banner */}
        <div className="mt-8 p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 dark:from-[#0e1629] dark:via-[#111930] dark:to-[#0f172a] border border-slate-700/80 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-400 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">
                {projects.githubHintTitle}
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                {projects.githubHintDesc}
              </p>
            </div>
          </div>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition-colors shrink-0"
          >
            <Github className="w-4 h-4" />
            <span>{projects.githubCta}</span>
          </a>
        </div>
      </div>

      {/* Project Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="relative w-full max-w-xl rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <ProjectArtwork id={selected.id} />

            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-lg bg-slate-950/80 text-slate-200 hover:text-white border border-slate-700 flex items-center justify-center cursor-pointer"
              aria-label={projects.closeModal}
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400">
                <span>{selected.category}</span>
                <span>•</span>
                <span>{selected.period}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white"
              >
                {selected.title}
              </h3>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {projects.roleLabel}:{' '}
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {selected.role}
                </span>
              </p>

              <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {selected.summary}
              </p>

              <div className="mt-5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  {projects.highlightsLabel}
                </h4>
                <ul className="space-y-2.5">
                  {selected.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap gap-1.5">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md font-mono text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 dark:hover:bg-slate-700 cursor-pointer"
                >
                  {projects.closeModal}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
