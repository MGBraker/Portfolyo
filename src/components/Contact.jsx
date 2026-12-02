import { useState, useRef, useEffect } from 'react'
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  MapPin,
  Copy,
  Check,
  Send,
  ExternalLink,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { getSafeExternalUrl, sanitizeSingleLine } from '../utils/safeUrl'

export default function Contact({ t, lang }) {
  const { contact } = t
  const [copiedKey, setCopiedKey] = useState(null)
  const [form, setForm] = useState({ name: '', subject: '', message: '' })
  const [formError, setFormError] = useState('')
  const copyTimerRef = useRef(null)

  const linkedinUrl = getSafeExternalUrl(PROFILE.links.linkedin)
  const githubUrl = getSafeExternalUrl(PROFILE.links.github)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const handleCopy = async (key, value) => {
    let copied = false
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value)
        copied = true
      }
    } catch {
      copied = false
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = value
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        copied = document.execCommand('copy')
        document.body.removeChild(textarea)
      } catch {
        copied = false
      }
    }

    if (copied) {
      setCopiedKey(key)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopiedKey(null), 2000)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleanName = sanitizeSingleLine(form.name, 100)
    const cleanSubject = sanitizeSingleLine(form.subject, 150)
    const cleanMessage = form.message.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, 1500)

    if (!cleanName || !cleanSubject || !cleanMessage) {
      setFormError(
        lang === 'tr'
          ? 'Lütfen ad, konu ve mesaj alanlarını boş bırakmadan doldur.'
          : 'Please fill in your name, subject, and message.'
      )
      return
    }

    setFormError('')
    const subject = encodeURIComponent(cleanSubject)
    const body = encodeURIComponent(`[${cleanName}]\n\n${cleanMessage}`)
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="py-20 sm:py-24 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-cyan-600 dark:text-cyan-400">
            {contact.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {contact.title}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            {contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8">
          {/* Direct Channels */}
          <div className="lg:col-span-6 min-w-0 space-y-3.5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              {contact.directChannels}
            </h3>

            {/* Email Card */}
            <div className="flex items-center justify-between gap-2.5 sm:gap-3 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 transition-colors">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {contact.cards.email}
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
                    {PROFILE.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors cursor-pointer shrink-0"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{contact.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{contact.copy}</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="flex items-center justify-between gap-2.5 sm:gap-3 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 transition-colors">
              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {contact.cards.phone}
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
                    {PROFILE.phoneDisplay}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phoneDisplay)}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors cursor-pointer shrink-0"
              >
                {copiedKey === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{contact.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{contact.copy}</span>
                  </>
                )}
              </button>
            </div>

            {/* LinkedIn + GitHub Row */}
            <div className="grid sm:grid-cols-2 gap-3.5">
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-w-0 flex items-center justify-between gap-2 p-4 rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {contact.cards.linkedin}
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        /in/eray-turhan
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-cyan-500 transition-colors" />
                </a>
              )}

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-w-0 flex items-center justify-between gap-2 p-4 rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-slate-500/10 border border-slate-500/20 flex items-center justify-center text-slate-700 dark:text-slate-200 shrink-0">
                      <Github className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {contact.cards.github}
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        @MGBraker
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-cyan-500 transition-colors" />
                </a>
              )}
            </div>

            {/* Location Card */}
            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {contact.cards.location}
                </p>
                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white break-words">
                  {PROFILE.location[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Message Form */}
          <div className="lg:col-span-6 min-w-0">
            <form
              onSubmit={handleSubmit}
              className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {contact.form.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {contact.form.subtitle}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="min-w-0">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-1.5"
                  >
                    {contact.form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value })
                      if (formError) setFormError('')
                    }}
                    placeholder={contact.form.namePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-1.5"
                  >
                    {contact.form.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    maxLength={150}
                    value={form.subject}
                    onChange={(e) => {
                      setForm({ ...form, subject: e.target.value })
                      if (formError) setFormError('')
                    }}
                    placeholder={contact.form.subjectPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono font-medium text-slate-600 dark:text-slate-400 mb-1.5"
                >
                  {contact.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  maxLength={1500}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value })
                    if (formError) setFormError('')
                  }}
                  placeholder={contact.form.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 resize-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-slate-900 dark:bg-cyan-400 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-cyan-300 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{contact.form.submit}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
