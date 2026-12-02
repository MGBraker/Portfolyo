import { ArrowRight, Github, Linkedin, Mail, MapPin, Terminal, ChevronDown } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { getSafeExternalUrl } from '../utils/safeUrl'

export default function Hero({ t, lang }) {
  const { hero, stats } = t
  const linkedinUrl = getSafeExternalUrl(PROFILE.links.linkedin)
  const githubUrl = getSafeExternalUrl(PROFILE.links.github)

  return (
    <section
      id="top"
      className="relative min-h-screen pt-24 sm:pt-28 pb-16 flex flex-col justify-center overflow-x-clip bg-grid-pattern"
    >
      {/* Ambient Quantum Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-cyan-500/15 dark:bg-cyan-500/15 blur-3xl animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-72 h-72 sm:w-[28rem] sm:h-[28rem] rounded-full bg-indigo-500/15 dark:bg-indigo-600/15 blur-3xl animate-pulse-glow"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">
          {/* Left Column: Intro */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 max-w-full px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-400/10 border border-cyan-600/25 dark:border-cyan-400/30 text-cyan-700 dark:text-cyan-300 text-xs sm:text-sm font-medium">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500 dark:bg-cyan-400" />
              </span>
              <span className="truncate">{hero.statusBadge}</span>
            </div>

            {/* Heading */}
            <div className="space-y-2">
              <p className="font-mono text-sm sm:text-base text-slate-600 dark:text-slate-400">
                {hero.greeting}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white break-words">
                {PROFILE.name}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-indigo-500">
                  .
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-cyan-700 dark:text-cyan-400">
                {hero.role}
              </p>
            </div>

            <p className="text-xl sm:text-2xl font-display font-medium text-slate-800 dark:text-slate-100 leading-snug max-w-2xl">
              {hero.headline}
            </p>

            <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed max-w-xl">
              {hero.summary}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-slate-900 dark:bg-cyan-400 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-cyan-300 shadow-lg shadow-slate-900/15 dark:shadow-cyan-500/20 transition-all hover:-translate-y-0.5"
              >
                {hero.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5"
              >
                {hero.secondaryCta}
              </a>
            </div>

            {/* Social Links & Location */}
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 pt-3 text-sm text-slate-600 dark:text-slate-400">
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  <Linkedin className="w-4 h-4 shrink-0" />
                  <span>LinkedIn</span>
                </a>
              )}
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">•</span>
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  <Github className="w-4 h-4 shrink-0" />
                  <span>GitHub</span>
                </a>
              )}
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">•</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{PROFILE.email}</span>
              </a>
              <span className="hidden sm:inline text-slate-300 dark:text-slate-700" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                <span>{PROFILE.location[lang]}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Developer Spec Card */}
          <div className="lg:col-span-5 min-w-0 w-full">
            <div className="relative animate-float-slow p-[1px] rounded-2xl bg-gradient-to-br from-cyan-500/45 via-indigo-500/30 to-slate-800/60 shadow-2xl">
              <div className="relative rounded-[15px] bg-slate-950 text-slate-100 overflow-hidden">
                {/* Window Bar */}
                <div className="flex items-center justify-between gap-2 px-4 py-3 bg-slate-900/90 border-b border-slate-800">
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="flex items-center gap-1.5 min-w-0 font-mono text-xs text-slate-400">
                    <Terminal className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
                    <span className="truncate">{hero.terminalTitle}</span>
                  </div>
                  <div className="hidden sm:block w-8 shrink-0" />
                </div>

                {/* Code Body */}
                <div className="p-4 sm:p-6 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
                  <p className="text-slate-500">{'{'}</p>
                  <div className="pl-3 sm:pl-4 space-y-1.5 break-words">
                    <p>
                      <span className="text-cyan-400">"name"</span>
                      <span className="text-slate-500">: </span>
                      <span className="text-emerald-300">"{PROFILE.name}"</span>
                      <span className="text-slate-500">,</span>
                    </p>
                    <p>
                      <span className="text-cyan-400">"university"</span>
                      <span className="text-slate-500">: </span>
                      <span className="text-emerald-300">"{hero.terminalData.university}"</span>
                      <span className="text-slate-500">,</span>
                    </p>
                    <div>
                      <span className="text-cyan-400">"focus"</span>
                      <span className="text-slate-500">: [</span>
                      <div className="pl-3 sm:pl-4">
                        {hero.terminalData.focus.map((item, idx) => (
                          <p key={item}>
                            <span className="text-amber-300">"{item}"</span>
                            {idx < hero.terminalData.focus.length - 1 && (
                              <span className="text-slate-500">,</span>
                            )}
                          </p>
                        ))}
                      </div>
                      <span className="text-slate-500">],</span>
                    </div>
                    <p>
                      <span className="text-cyan-400">"highlight"</span>
                      <span className="text-slate-500">: </span>
                      <span className="text-indigo-300">"{hero.terminalData.achievement}"</span>
                      <span className="text-slate-500">,</span>
                    </p>
                    <p>
                      <span className="text-cyan-400">"goal"</span>
                      <span className="text-slate-500">: </span>
                      <span className="text-emerald-300">"{hero.terminalData.status}"</span>
                      <span className="text-slate-500">,</span>
                    </p>
                    <p>
                      <span className="text-cyan-400">"location"</span>
                      <span className="text-slate-500">: </span>
                      <span className="text-emerald-300">"{hero.terminalData.location}"</span>
                    </p>
                  </div>
                  <p className="text-slate-500">{'}'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="min-w-0 p-4 sm:p-5 rounded-2xl bg-white/80 dark:bg-[#0d1322]/80 backdrop-blur border border-slate-200/90 dark:border-slate-800/90 hover:border-cyan-500/40 transition-colors"
            >
              <div className="font-display text-xl sm:text-3xl font-bold text-slate-900 dark:text-white break-words">
                {stat.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 break-words">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Hint */}
        <div className="hidden sm:flex justify-center mt-10">
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <span>{hero.scrollHint}</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  )
}
