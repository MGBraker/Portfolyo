import { Gamepad2, Wrench, Users, CheckCircle2 } from 'lucide-react'

const PILLAR_ICONS = {
  gamedev: Gamepad2,
  hardware: Wrench,
  teamwork: Users,
}

export default function About({ t }) {
  const { about } = t

  return (
    <section id="about" className="py-20 sm:py-24 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-cyan-600 dark:text-cyan-400">
            {about.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {about.title}
          </h2>
        </div>

        {/* Narrative + Quick Profile Facts */}
        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 min-w-0 space-y-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="lg:col-span-5 min-w-0 rounded-2xl p-5 sm:p-6 bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-4">
              {about.quickFactsTitle}
            </h3>
            <dl className="space-y-3.5">
              {about.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-3 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0 last:pb-0"
                >
                  <dt className="text-xs font-mono uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-slate-900 dark:text-slate-100 sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* 3 Focus Pillars */}
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {about.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || CheckCircle2
            return (
              <div
                key={pillar.id}
                className="group p-6 rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition-all hover:-translate-y-1 shadow-xs"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 dark:bg-cyan-400/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
