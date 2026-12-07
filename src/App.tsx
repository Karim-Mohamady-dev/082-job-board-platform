import { useEffect, useState, type FormEvent } from 'react'
import { MapPin, MagnifyingGlass } from '@phosphor-icons/react'
import { dicts, getList, getText, loadLang, saveLang, type Lang } from './i18n'
import { CookieBar, Faq, FinalCta, Header, LegalDialog, LeadForm, Pricing, SiteFooter, useLead } from './Shared'

type Job = { title: string; company: string; meta: string; salary: string; reply: string; tag: string }
type Item = { title: string; text: string }
type Stat = { value: string; label: string }
type Quote = { quote: string; name: string; role: string; avatar: string }

const KEY = '082-lang'
const COOKIE = '082-cookie'

export default function App() {
  const [lang, setLang] = useState<Lang>(() => loadLang(KEY))
  const dict = dicts[lang]
  const t = (k: string) => getText(dict, k)
  const list = <T,>(k: string) => getList<T>(dict, k)
  const lead = useLead(t)
  const [legal, setLegal] = useState<'' | 'privacy' | 'terms'>('')
  const [cookieOpen, setCookieOpen] = useState(() => { try { return !localStorage.getItem(COOKIE) } catch { return true } })
  const [role, setRole] = useState('')
  const [city, setCity] = useState('')
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    saveLang(KEY, lang)
  }, [lang])
  function closeCookie(c: string) { try { localStorage.setItem(COOKIE, c) } catch { /* ignore */ } setCookieOpen(false) }
  function search(e: FormEvent) {
    e.preventDefault()
    document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' })
  }

  const jobs = list<Job>('jobs.rows')
  const stats = list<Stat>('stats.items')
  const problems = list<Item>('problem.items')
  const features = list<Item>('features.items')
  const steps = list<Item>('steps.items')
  const quotes = list<Quote>('social.items')
  const nav = [
    { href: '#jobs', label: t('nav.product') },
    { href: '#features', label: t('nav.features') },
    { href: '#how', label: t('nav.how') },
    { href: '#pricing', label: t('nav.pricing') },
    { href: '#faq', label: t('nav.faq') },
  ]

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Header t={t} list={list} lang={lang} setLang={setLang} brand="Shortlist" nav={nav} />
      <main>
        <section className="beam border-b border-line">
          <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 lg:pt-24">
            <div className="max-w-3xl">
              <p className="mono text-accent">{t('hero.eyebrow')}</p>
              <h1 className="mt-4 text-4xl leading-[1.03] sm:text-5xl lg:text-6xl">{t('hero.title')}</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{t('hero.subtitle')}</p>
            </div>
            <form onSubmit={search} className="mt-8 flex max-w-3xl flex-col gap-2 rounded-[var(--radius)] border border-line bg-panel p-2 sm:flex-row">
              <label className="sr-only" htmlFor="role">{t('hero.search')}</label>
              <div className="flex flex-1 items-center gap-2 px-2">
                <MagnifyingGlass size={16} className="text-muted" />
                <input id="role" value={role} onChange={(e) => setRole(e.target.value)} placeholder={t('hero.searchPlaceholder')} className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted/70" />
              </div>
              <div className="flex flex-1 items-center gap-2 border-t border-line px-2 sm:border-s sm:border-t-0">
                <MapPin size={16} className="text-muted" />
                <label className="sr-only" htmlFor="city">{t('hero.where')}</label>
                <input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder={t('hero.wherePlaceholder')} className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted/70" />
              </div>
              <button type="submit" className="rounded-[var(--radius)] bg-accent px-5 py-2.5 text-sm font-semibold text-onaccent">{t('hero.button')}</button>
            </form>
            <p className="mono mt-3 text-muted">{t('hero.proof')}</p>
          </div>

          <div id="jobs" className="mx-auto max-w-6xl px-5 pb-14">
            <div className="flex items-center justify-between border-b border-line pb-2">
              <p className="mono text-accent">{t('jobs.label')}</p>
              <p className="mono text-muted">{t('jobs.salary')}</p>
            </div>
            <ul className="divide-y divide-line">
              {jobs.map((j) => (
                <li key={j.title} className="group grid gap-2 py-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold group-hover:text-accent">{j.title}</h3>
                      <span className="mono rounded-full border border-line px-2 py-0.5 text-muted">{j.tag}</span>
                    </div>
                    <p className="mt-1 text-sm text-ink/75">{j.company} · {j.meta}</p>
                  </div>
                  <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end sm:gap-1">
                    <p className="text-sm font-semibold text-accent">{j.salary}</p>
                    <p className="mono text-muted">{j.reply}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col items-start gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <img src="/photos/interview.jpg" alt={t('hero.photoAlt')} className="h-24 w-full rounded-[var(--radius)] object-cover sm:w-64" loading="lazy" />
              <p className="text-xs text-muted">{t('hero.caption')} · {t('misc.demo')}</p>
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-panel">
          <div className="mx-auto grid max-w-6xl grid-cols-2 divide-line px-5 py-8 sm:grid-cols-4 sm:divide-x">
            {stats.map((s) => (
              <div key={s.label} className="px-1 py-2 sm:px-5">
                <p className="text-2xl font-extrabold text-accent sm:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs leading-snug text-muted">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="mono mx-auto max-w-6xl px-5 pb-5 text-muted">{t('stats.note')}</p>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="mono text-accent">{t('problem.eyebrow')}</p>
              <h2 className="mt-3 text-3xl sm:text-4xl">{t('problem.title')}</h2>
              <p className="mt-3 leading-relaxed text-muted">{t('problem.text')}</p>
              <img src="/photos/team.jpg" alt="" className="mt-6 h-44 w-full rounded-[var(--radius)] object-cover" loading="lazy" />
            </div>
            <div className="space-y-4">
              {problems.map((p) => (
                <div key={p.title} className="border-s-2 border-accent bg-panel px-5 py-4">
                  <h3 className="text-base font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="border-y border-line bg-panel py-16">
          <div className="mx-auto max-w-6xl px-5">
            <p className="mono text-accent">{t('features.eyebrow')}</p>
            <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('features.title')}</h2>
            <div className="mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {features.map((f) => (
                <article key={f.title} className="flex gap-4">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <div>
                    <h3 className="text-base font-semibold">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{f.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-5 py-16">
          <p className="mono text-accent">{t('steps.eyebrow')}</p>
          <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('steps.title')}</h2>
          <ol className="mt-9 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-[var(--radius)] border border-line bg-panel p-5">
                <span className="mono text-accent">0{i + 1}</span>
                <h3 className="mt-2 text-base font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-y border-line bg-panel py-16">
          <div className="mx-auto max-w-6xl px-5">
            <p className="mono text-accent">{t('social.eyebrow')}</p>
            <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('social.title')}</h2>
            <div className="mt-9 grid gap-6 md:grid-cols-3">
              {quotes.map((q) => (
                <figure key={q.name} className="rounded-[var(--radius)] border border-line bg-paper p-5">
                  <blockquote className="text-sm leading-relaxed">“{q.quote}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <img src={`/photos/${q.avatar}`} alt="" className="size-9 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="text-sm font-semibold">{q.name}</p>
                      <p className="mono text-muted">{q.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <Pricing t={t} list={list} />
        <Faq t={t} list={list} />
        <FinalCta t={t} list={list} lead={lead} photo="cta-job.jpg" />
      </main>
      <SiteFooter t={t} list={list} brand="Shortlist" onLegal={setLegal} />
      <LegalDialog t={t} list={list} legal={legal} onClose={() => setLegal('')} />
      {cookieOpen && <CookieBar t={t} list={list} onClose={closeCookie} />}
    </div>
  )
}
