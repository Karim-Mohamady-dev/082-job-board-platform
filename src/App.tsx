import { useEffect, useMemo, useState } from 'react'
import { Bookmark, Briefcase, Globe, MagnifyingGlass, MapPin } from '@phosphor-icons/react'
import { t, type Lang } from './i18n'
import { companies, jobs as seedJobs, type Application, type Job, type JobType } from './data'

const KEY = 'careerboard-lang'
const STORE_APP = 'careerboard-apps-v1'
const STORE_SAVED = 'careerboard-saved-v1'
const TYPES: JobType[] = ['fullTime', 'partTime', 'remote']

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'))
  const [tab, setTab] = useState<'jobs' | 'saved' | 'applications'>('jobs')
  const [apps, setApps] = useState<Application[]>(() => { try { const r = localStorage.getItem(STORE_APP); return r ? JSON.parse(r) as Application[] : [] } catch { return [] } })
  const [saved, setSaved] = useState<string[]>(() => { try { const r = localStorage.getItem(STORE_SAVED); return r ? JSON.parse(r) as string[] : [] } catch { return [] } })
  const [q, setQ] = useState('')
  const [loc, setLoc] = useState('all')
  const [type, setType] = useState<'all' | JobType>('all')
  const [selected, setSelected] = useState<Job | null>(null)
  const [company, setCompany] = useState<string | null>(null)
  const [showApply, setShowApply] = useState(false)
  const [notice, setNotice] = useState('')
  const [form, setForm] = useState({ name: '', email: '', resume: '', cover: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; localStorage.setItem(KEY, lang) }, [lang])
  useEffect(() => { localStorage.setItem(STORE_APP, JSON.stringify(apps)) }, [apps])
  useEffect(() => { localStorage.setItem(STORE_SAVED, JSON.stringify(saved)) }, [saved])
  const tr = (k: string) => t(lang, k)
  const locations = useMemo(() => [...new Set(seedJobs.map(j => j.location))], [])
  const filtered = useMemo(() => seedJobs.filter(j => (loc === 'all' || j.location === loc) && (type === 'all' || j.type === type) && (q.trim() === '' || (j.title + j.company + j.skills.join(' ')).toLowerCase().includes(q.toLowerCase()))), [q, loc, type])
  const toggleSave = (id: string) => setSaved(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])
  const submit = () => {
    const e: Record<string, string> = {}
    if (!selected) return
    if (!form.name.trim()) e.name = tr('nameReq')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = tr('emailReq')
    if (!form.resume.trim()) e.resume = tr('resumeReq')
    setErrors(e); if (Object.keys(e).length) return
    setApps([{ id: `a${Date.now()}`, jobId: selected.id, jobTitle: selected.title, company: selected.company, name: form.name.trim(), email: form.email.trim(), date: new Date().toISOString().slice(0, 10) }, ...apps])
    setForm({ name: '', email: '', resume: '', cover: '' }); setShowApply(false); setNotice(tr('applied'))
  }
  const jobCard = (j: Job) => (
    <article key={j.id} className="flex h-full flex-col rounded-2xl border border-[#e3e3e3] p-4">
      <div className="flex items-start justify-between gap-2">
        <span className="caption-4 rounded-full bg-[#EFF6FF] px-3 py-1 text-[#1D4ED8]">{tr(j.type)}</span>
        <button onClick={() => toggleSave(j.id)} aria-label={tr('saved')} aria-pressed={saved.includes(j.id)} className="motion-hover rounded-full p-2 hover:bg-[#f5f5f5] active:scale-[0.98]"><Bookmark size={20} weight={saved.includes(j.id) ? 'fill' : 'regular'} className={saved.includes(j.id) ? 'text-[#1D4ED8]' : ''} /></button>
      </div>
      <h3 className="title-2 mt-3 font-semibold">{j.title}</h3>
      <p className="body-6 mt-1 flex items-center gap-1 text-[#555]"><Briefcase size={14} />{j.company} · <MapPin size={14} />{j.location}</p>
      <p className="body-5 mt-3">${j.salaryMin.toLocaleString()} – ${j.salaryMax.toLocaleString()} / {lang === 'ar' ? 'شهر' : 'month'} · {j.experience} {tr('years')} {tr('experience')}</p>
      <div className="mt-3 flex flex-wrap gap-2">{j.skills.map(s => <span key={s} className="caption-4 rounded-full bg-[#f5f5f5] px-2 py-1">{s}</span>)}</div>
      <div className="mt-4 flex gap-2"><button onClick={() => { setSelected(j); setCompany(null); setShowApply(false) }} className="button-sm motion-hover flex-1 rounded-xl bg-[#181818] px-3 py-2 text-white active:scale-[0.98]">{tr('viewDetails')}</button><button onClick={() => { setSelected(j); setShowApply(true) }} className="button-sm motion-hover flex-1 rounded-xl bg-[#1D4ED8] px-3 py-2 text-white active:scale-[0.98]">{tr('apply')}</button></div>
    </article>
  )
  const co = company ? companies[company] : null
  return (
    <div className="min-h-screen bg-white text-[#181818]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-2 focus:bg-white">Skip</a>
      <header className="sticky top-4 z-20 mx-auto max-w-6xl px-4">
        <nav className="flex items-center justify-between gap-4 rounded-2xl border border-[#e3e3e3] bg-white/90 px-4 py-3 shadow-sm backdrop-blur">
          <span className="title-1 flex items-center gap-2 font-semibold"><Briefcase size={22} className="text-[#1D4ED8]" />{tr('appName')}</span>
          <div className="hidden items-center gap-2 md:flex">
            {([['jobs', tr('jobs')], ['saved', `${tr('saved')} (${saved.length})`], ['applications', `${tr('myApplications')} (${apps.length})`]] as const).map(([id, label]) => <button key={id} onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined} className={`button-sm motion-hover rounded-full px-4 py-2 active:scale-[0.98] ${tab === id ? 'bg-[#181818] text-white' : 'text-[#555] hover:bg-[#f5f5f5]'}`}>{label}</button>)}
          </div>
          <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="button-sm motion-hover flex items-center gap-2 rounded-full border border-[#e3e3e3] px-3 py-2 active:scale-[0.98]"><Globe size={16} />{tr('langSwitch')}</button>
        </nav>
        <div className="mt-4 flex gap-2 overflow-x-auto md:hidden">
          {([['jobs', tr('jobs')], ['saved', tr('saved')], ['applications', tr('myApplications')]] as const).map(([id, label]) => <button key={id} onClick={() => setTab(id)} className={`button-sm shrink-0 rounded-full px-4 py-2 ${tab === id ? 'bg-[#181818] text-white' : 'border border-[#e3e3e3]'}`}>{label}</button>)}
        </div>
      </header>
      <main id="main" className="mx-auto max-w-6xl px-4 pb-16">
        <section className="pt-12 pb-8">
          <h1 className="heading-1 hero-gradient max-w-[680px]">{tr('heroTitle')}</h1>
          <p className="body-3 mt-4 max-w-[680px] text-[#555]">{tr('heroSub')}</p>
          {notice && <p role="status" className="caption-2 mt-3 text-[#0F766E]">{notice}</p>}
        </section>
        {tab === 'jobs' && (
          <section>
            <div className="flex flex-wrap gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#e3e3e3] px-3 py-2 min-w-52"><MagnifyingGlass size={16} /><input value={q} onChange={e => setQ(e.target.value)} placeholder={tr('searchPh')} aria-label={tr('searchPh')} className="w-full bg-transparent text-sm outline-none" /></div>
              <select value={loc} onChange={e => setLoc(e.target.value)} aria-label={tr('location')} className="button-sm rounded-xl border border-[#e3e3e3] px-3 py-2"><option value="all">{tr('allLocations')}</option>{locations.map(l => <option key={l} value={l}>{l}</option>)}</select>
              <select value={type} onChange={e => setType(e.target.value as 'all' | JobType)} aria-label={tr('jobType')} className="button-sm rounded-xl border border-[#e3e3e3] px-3 py-2"><option value="all">{tr('allTypes')}</option>{TYPES.map(x => <option key={x} value={x}>{tr(x)}</option>)}</select>
              {(q || loc !== 'all' || type !== 'all') && <button onClick={() => { setQ(''); setLoc('all'); setType('all') }} className="button-sm rounded-xl border border-[#e3e3e3] px-3 py-2">{tr('clearFilters')}</button>}
            </div>
            {filtered.length === 0 ? <div className="mt-4 rounded-2xl border border-dashed border-[#e3e3e3] p-8 text-center"><p className="body-3">{tr('noJobs')}</p><button onClick={() => { setQ(''); setLoc('all'); setType('all') }} className="button-sm mt-4 rounded-xl bg-[#181818] px-3 py-2 text-white">{tr('clearFilters')}</button></div> : (
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{filtered.map(jobCard)}</div>
            )}
            {selected && (
              <article className="mt-6 rounded-2xl border border-[#1D4ED8] p-4 sm:p-6">
                <div className="flex flex-wrap justify-between gap-2"><h2 className="heading-6">{selected.title}</h2><span className="caption-5 text-[#777]">{tr('posted')}: {selected.posted}</span></div>
                <p className="body-6 mt-2 text-[#555]">{selected.company} · {selected.location} · {tr(selected.type)} · ${selected.salaryMin.toLocaleString()} – ${selected.salaryMax.toLocaleString()}</p>
                <p className="body-3 mt-4">{selected.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">{selected.skills.map(s => <span key={s} className="caption-4 rounded-full bg-[#f5f5f5] px-2 py-1">{s}</span>)}</div>
                <div className="mt-4 flex flex-wrap gap-2"><button onClick={() => setShowApply(v => !v)} className="button-md rounded-xl bg-[#1D4ED8] px-3 py-2 text-white active:scale-[0.98]">{tr('apply')}</button><button onClick={() => setCompany(selected.company)} className="button-md rounded-xl border border-[#e3e3e3] px-3 py-2">{tr('viewCompany')}</button><button onClick={() => setSelected(null)} className="button-md rounded-xl border border-[#e3e3e3] px-3 py-2">{tr('cancel')}</button></div>
                {co && <div className="mt-4 rounded-xl bg-[#EFF6FF] p-4"><h3 className="title-2 font-semibold">{tr('aboutCompany')}: {co.name}</h3><p className="body-6 mt-2">{co.about}</p><p className="caption-2 mt-2 text-[#555]">{co.industry} · {co.size} · {co.location}</p></div>}
                {showApply && (
                  <div className="mt-4 rounded-xl border border-[#e3e3e3] p-4">
                    <h3 className="title-2 font-semibold">{tr('applyTitle')}</h3>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <label className="block"><span className="title-4">Name</span><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2 text-sm" />{errors.name && <span className="caption-2 text-[#B91C1C]">{errors.name}</span>}</label>
                      <label className="block"><span className="title-4">Email</span><input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2 text-sm" dir="ltr" />{errors.email && <span className="caption-2 text-[#B91C1C]">{errors.email}</span>}</label>
                      <label className="block sm:col-span-2"><span className="title-4">{tr('resumeReq')}</span><input value={form.resume} onChange={e => setForm({ ...form, resume: e.target.value })} placeholder="https://" className="mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2 text-sm" dir="ltr" />{errors.resume && <span className="caption-2 text-[#B91C1C]">{errors.resume}</span>}</label>
                      <label className="block sm:col-span-2"><span className="title-4">{tr('coverLetter')}</span><textarea value={form.cover} onChange={e => setForm({ ...form, cover: e.target.value })} rows={3} className="mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2 text-sm" /></label>
                    </div>
                    <button onClick={submit} className="button-md mt-4 rounded-xl bg-[#1D4ED8] px-3 py-2 text-white active:scale-[0.98]">{tr('sendApplication')}</button>
                  </div>
                )}
              </article>
            )}
          </section>
        )}
        {tab === 'saved' && (
          <section>
            <h2 className="heading-5">{tr('saved')} ({saved.length})</h2>
            {saved.length === 0 ? <div className="mt-4 rounded-2xl border border-dashed border-[#e3e3e3] p-8 text-center"><p className="body-3">{tr('savedEmpty')}</p></div> : <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{seedJobs.filter(j => saved.includes(j.id)).map(jobCard)}</div>}
          </section>
        )}
        {tab === 'applications' && (
          <section>
            <h2 className="heading-5">{tr('myApplications')} ({apps.length})</h2>
            {apps.length === 0 ? <div className="mt-4 rounded-2xl border border-dashed border-[#e3e3e3] p-8 text-center"><p className="body-3">{tr('noApplications')}</p></div> : (
              <ul className="mt-4 space-y-4">{apps.map(a => <li key={a.id} className="rounded-2xl border border-[#e3e3e3] p-4"><p className="title-3 font-semibold">{a.jobTitle}</p><p className="body-6 mt-1 text-[#555]">{a.company} · {a.name} · {a.email} · {a.date}</p></li>)}</ul>
            )}
          </section>
        )}
        <section className="mt-16 rounded-2xl bg-[#181818] p-8 text-white"><p className="heading-3 max-w-[680px]">{tr('tagline')}</p></section>
      </main>
      <footer className="border-t border-[#e3e3e3] py-8"><div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-4"><p className="caption-2 text-[#777]">{tr('footerNote')}</p><div className="flex gap-4"><a href="#" className="caption-2">{tr('privacy')}</a><a href="#" className="caption-2">{tr('terms')}</a></div></div></footer>
    </div>
  )
}
