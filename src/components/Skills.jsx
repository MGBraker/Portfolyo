import { Gamepad2, Cpu, FileSpreadsheet, Globe, ChevronRight } from 'lucide-react'

const SKILL_ICONS = {
  gamedev: Gamepad2,
  hardware: Cpu,
  office: FileSpreadsheet,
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

        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {skills.categories.map((category) => {
            const Icon = SKILL_ICONS[category.id] || Cpu
            return (
              <div
                key={category.id}
                className="group min-w-0 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition-all shadow-xs"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 border border-cyan-500/25 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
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
