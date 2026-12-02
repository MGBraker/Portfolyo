import { Code2, Gamepad2, Sparkles, Cpu, Globe, ChevronRight } from 'lucide-react'

const SKILL_ICONS = {
  gamedev: Gamepad2,
  ai_dev: Sparkles,
  hardware: Cpu,
  language: Globe,
}

export default function Skills({ t }) {
  const { skills } = t

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 scroll-mt-16 bg-slate-100/70 dark:bg-[#0a0f1c]/70 border-y border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-cyan-600 dark:text-cyan-400">
            {skills.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {skills.title}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            {skills.subtitle}
          </p>
        </div>

        {/* Featured Programming Languages & Dev Tools Showcase */}
        <div className="mt-10 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 border border-cyan-500/25 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
              <Code2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="font-mono text-[11px] font-semibold tracking-widest text-slate-400 dark:text-slate-500">
                {skills.stackTag}
              </span>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {skills.stackTitle}
              </h3>
            </div>
          </div>

          <div className="mt-6 grid lg:grid-cols-12 gap-6">
            {/* Programming Languages */}
            <div className="lg:col-span-7 min-w-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                {skills.languagesLabel}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {skills.programmingLanguages.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs sm:text-sm font-semibold bg-slate-100/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700/80 hover:border-cyan-500/60 transition-colors"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 ${lang.color}`} aria-hidden="true" />
                    <span>{lang.name}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Dev Tools & Platforms */}
            <div className="lg:col-span-5 min-w-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                {skills.toolsLabel}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {skills.devTools.map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center px-3.5 py-2 rounded-xl font-mono text-xs sm:text-sm font-medium bg-cyan-500/10 dark:bg-cyan-400/10 text-cyan-800 dark:text-cyan-300 border border-cyan-500/25 hover:border-cyan-400/60 transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2x2 Competency Cards */}
        <div className="mt-6 grid sm:grid-cols-2 gap-6">
          {skills.categories.map((category) => {
            const Icon = SKILL_ICONS[category.id] || Cpu
            return (
              <div
                key={category.id}
                className="group min-w-0 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition-all shadow-xs"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 border border-cyan-500/25 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[11px] font-semibold tracking-widest text-slate-400 dark:text-slate-500">
                        {category.tag}
                      </span>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300"
                    >
                      <ChevronRight className="w-4 h-4 text-cyan-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
