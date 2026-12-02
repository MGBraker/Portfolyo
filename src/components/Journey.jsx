import { GraduationCap, CalendarDays, Sparkles } from 'lucide-react'

export default function Journey({ t }) {
  const { journey } = t

  return (
    <section
      id="journey"
      className="py-20 sm:py-24 scroll-mt-16 bg-slate-100/70 dark:bg-[#0a0f1c]/70 border-y border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-cyan-600 dark:text-cyan-400">
            {journey.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {journey.title}
          </h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-8">
          {/* Education Column */}
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {journey.educationTitle}
              </h3>
            </div>

            <div className="space-y-4">
              {journey.education.map((edu) => (
                <div
                  key={edu.school}
                  className="relative p-6 rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 shadow-xs"
                >
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 font-mono text-xs font-semibold">
                    <CalendarDays className="w-3.5 h-3.5" />
                    <span>{edu.period}</span>
                  </div>
                  <h4 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                    {edu.school}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-cyan-700 dark:text-cyan-400">
                    {edu.degree}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {edu.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Sectoral Events Column */}
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {journey.eventsTitle}
              </h3>
            </div>

            <div className="space-y-4">
              {journey.events.map((event) => (
                <div
                  key={event.name}
                  className="p-6 rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 hover:border-indigo-500/40 transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                      {event.name}
                    </h4>
                    <span className="px-2.5 py-0.5 rounded-md font-mono text-xs bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-semibold shrink-0">
                      {event.year}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {event.role}
                  </p>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {event.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
