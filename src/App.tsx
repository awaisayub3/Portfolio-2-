import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

/* ---------- Icons ---------- */
const paths: Record<string, ReactNode> = {
  home: <path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />,
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  arrow: <path d="M7 17 17 7M8 7h9v9" />,
  download: <path d="M12 3v12m0 0-5-5m5 5 5-5M4 20h16" />,
  left: <path d="m15 6-6 6 6 6" />,
  right: <path d="m9 6 6 6-6 6" />,
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
  layers: <path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  sparkle: <path d="M12 3c.8 4.5 2.5 6.2 7 7-4.5.8-6.2 2.5-7 7-.8-4.5-2.5-6.2-7-7 4.5-.8 6.2-2.5 7-7z" />,
  diamond: <path d="M6 3h12l4 6-10 12L2 9zM2 9h20M12 21 8 9l4-6 4 6z" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </>
  ),
  pen: <path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" />,
  tool: <path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 1-2-2zM4 4l5 5" />,
  copy: (
    <>
      <rect x="8" y="8" width="13" height="13" />
      <path d="M16 8V3H3v13h5" />
    </>
  ),
  check: <path d="m4 12 5 5L20 6" />,
  cap: <path d="M2 9l10-5 10 5-10 5zM6 11v5c3.5 2.5 8.5 2.5 12 0v-5M22 9v6" />,
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" />
      <path d="M8 7V4h8v3M3 13h18" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
    </>
  ),
  list: <path d="M9 6h12M9 12h12M9 18h12M4 6h1M4 12h1M4 18h1" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
}

function Icon({ name, className = 'size-4' }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden
    >
      {paths[name]}
    </svg>
  )
}

/* ---------- Data ---------- */
type Tab = 'home' | 'portfolio' | 'about' | 'connect'
const tabs: { id: Tab; label: string; icon: string; n: string }[] = [
  { id: 'home', label: 'Home', icon: 'home', n: '01' },
  { id: 'portfolio', label: 'Portfolio', icon: 'grid', n: '02' },
  { id: 'about', label: 'About', icon: 'user', n: '03' },
  { id: 'connect', label: 'Connect', icon: 'mail', n: '04' },
]

const services = [
  { icon: 'layers', title: 'Product Design', sub: 'End-to-end flows for SaaS & fintech.' },
  { icon: 'sparkle', title: 'Motion & Prototyping', sub: 'Interfaces that feel alive.' },
  { icon: 'diamond', title: 'Brand Systems', sub: 'Identity that scales to product.' },
  { icon: 'compass', title: 'Design Leadership', sub: 'Process, rituals and critique.' },
]

const tools = ['Figma', 'Framer', 'Rive', 'Linear', 'Notion', 'Spline', 'Cursor', 'Arc']

const projects = [
  {
    img: '/images/work-fintech.png',
    title: 'Ledgerly',
    tint: '#2f3fe0',
    kind: 'Mobile banking',
    year: '2025',
    role: 'Lead Product Designer',
    blurb: 'A calmer money app for freelancers: invoices, taxes and savings pots in one place.',
    metric: '+31%',
    metricLabel: 'activation',
  },
  {
    img: '/images/work-dashboard.png',
    title: 'Fieldnote',
    tint: '#8a6a4a',
    kind: 'Analytics dashboard',
    year: '2024',
    role: 'Design Lead',
    blurb: 'Research repository and insights dashboard used by 400+ product teams.',
    metric: '2.4×',
    metricLabel: 'weekly usage',
  },
  {
    img: '/images/work-brand.png',
    title: 'Nimble',
    tint: '#17160f',
    kind: 'Brand identity',
    year: '2023',
    role: 'Brand & Visual Designer',
    blurb: 'A geometric identity system for a sustainable logistics studio, from mark to merch.',
    metric: '38',
    metricLabel: 'brand assets',
  },
  {
    img: '/images/work-food.png',
    title: 'Tavola',
    tint: '#b9502b',
    kind: 'Mobile UX',
    year: '2022',
    role: 'Product Designer',
    blurb: 'Neighbourhood food ordering that puts small kitchens first, with a 3-tap reorder flow.',
    metric: '−42%',
    metricLabel: 'checkout time',
  },
  {
    img: '/images/work-health.png',
    title: 'Wellbe',
    tint: '#5f7f69',
    kind: 'UX research & design',
    year: '2021',
    role: 'UX Researcher & Designer',
    blurb: 'A gentle mood and habit tracker shaped with 40 patient interviews and clinicians.',
    metric: '4.8★',
    metricLabel: 'app store',
  },
]

const journey = {
  education: [
    { title: 'University of Lisbon', sub: 'BA Communication Design', year: '2015' },
    { title: 'Royal College of Art', sub: 'MA Interaction Design', year: '2017' },
    { title: 'Interaction Design Foundation', sub: 'UX Research Certificate', year: '2019' },
  ],
  experience: [
    { title: 'Independent', sub: 'Product Design Partner', year: '2023 — Now' },
    { title: 'Fieldnote', sub: 'Design Lead', year: '2020 — 23' },
    { title: 'Ledgerly', sub: 'Senior Product Designer', year: '2018 — 20' },
  ],
}

const clients = [
  { name: 'Ledgerly', cls: 'font-bold tracking-tight text-cobalt' },
  { name: 'fieldnote', cls: 'font-medium italic text-[#8a6a4a]' },
  { name: 'NIMBLE', cls: 'font-bold tracking-[0.25em]' },
  { name: 'tavola', cls: 'font-semibold lowercase text-[#b9502b]' },
  { name: 'Wellbe', cls: 'font-semibold tracking-wide text-[#5f7f69]' },
  { name: 'NORTE', cls: 'font-light tracking-[0.35em]' },
]

const EMAIL = 'hello@theomarlow.com'

/* ---------- Primitives ---------- */
function Card({
  children,
  className = '',
  eyebrow,
  title,
  icon,
  dark,
}: {
  children: ReactNode
  className?: string
  eyebrow?: string
  title?: string
  icon?: string
  dark?: boolean
}) {
  return (
    <section
      className={`flex min-h-0 flex-col overflow-hidden border ${
        dark ? 'border-ink bg-ink text-card' : 'border-line bg-card'
      } ${className}`}
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
      {eyebrow && (
        <footer
          className={`flex shrink-0 items-center gap-3 border-t px-4 py-2.5 ${
            dark ? 'border-white/10' : 'border-line'
          }`}
        >
          {icon && (
            <span
              className={`grid size-8 place-items-center border ${dark ? 'border-white/15' : 'border-line'}`}
            >
              <Icon name={icon} />
            </span>
          )}
          <div className="leading-tight">
            <p className={`font-label font-medium text-[11px] uppercase tracking-[0.14em] ${dark ? 'text-white/50' : 'text-muted'}`}>
              {eyebrow}
            </p>
            <p className="text-sm font-semibold uppercase tracking-wide">{title}</p>
          </div>
        </footer>
      )}
    </section>
  )
}

function Mono({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`font-label font-medium text-[11px] uppercase tracking-[0.14em] text-muted ${className}`}>{children}</p>
}

function useClock() {
  const [t, setT] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])
  return t.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Lisbon' })
}

/* ---------- Home ---------- */
function Home({ go }: { go: (t: Tab) => void }) {
  const [slide, setSlide] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % projects.length), 4500)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="rise grid h-full gap-3 lg:grid-cols-12">
      {/* Profile */}
      <Card className="lg:col-span-3">
        <div className="relative min-h-64 flex-1 overflow-hidden lg:min-h-24">
          <img src="/images/portrait.png" alt="Portrait of Theo Marlow" className="absolute inset-0 size-full object-cover" />
          <button
            onClick={() => go('about')}
            className="absolute right-3 top-3 grid size-9 place-items-center bg-card/90 backdrop-blur transition hover:bg-cobalt hover:text-white"
            aria-label="Read more about Theo"
          >
            <Icon name="arrow" />
          </button>
        </div>
        <div className="shrink-0 space-y-2.5 p-4">
          <div>
            <h1 className="font-display font-semibold tracking-tight text-3xl leading-tight">Theo Marlow</h1>
            <p className="text-sm text-muted">Product Designer</p>
          </div>
          <p className="text-[13px] leading-relaxed text-ink/75">
            Designing calm, functional software for people who have better things to do than fight their tools.
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <span className="flex items-center gap-2 border border-line px-2.5 py-2">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              Available
            </span>
            <span className="flex items-center gap-2 border border-line px-2.5 py-2">
              <Icon name="pin" className="size-3.5" /> Lisbon, PT
            </span>
          </div>
          <a
            href="#"
            className="flex items-center justify-center gap-2 bg-ink py-2.5 text-xs font-medium text-card transition hover:bg-cobalt"
          >
            <Icon name="download" className="size-3.5" /> Download Resume
          </a>
        </div>
      </Card>

      {/* Services */}
      <Card className="lg:col-span-4" eyebrow="Services" title="What I offer" icon="pen">
        <ul className="flex flex-1 flex-col divide-y divide-line">
          {services.map((s, i) => (
            <li key={s.title} className="group flex min-h-14 flex-1 items-center gap-4 px-4 py-2 transition hover:bg-paper/60">
              <span className="grid size-10 shrink-0 place-items-center border border-line transition group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">
                <Icon name={s.icon} className="size-[18px]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{s.title}</p>
                <p className="truncate text-[13px] text-muted">{s.sub}</p>
              </div>
              <span className="font-label font-medium text-[11px] text-muted">0{i + 1}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Right column */}
      <div className="flex min-h-0 flex-col gap-3 lg:col-span-5">
        <Card className="flex-1" eyebrow="Latest work" title={projects[slide].title} icon="grid" dark>
          <button onClick={() => go('portfolio')} className="group relative min-h-64 flex-1 overflow-hidden text-left lg:min-h-32">
            {projects.map((p, i) => (
              <img
                key={p.title}
                src={p.img}
                alt={p.title}
                className={`absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105 ${
                  i === slide ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
            <span className="absolute left-3 top-3 bg-ink/70 px-2 py-1 font-label font-medium text-[11px] uppercase tracking-widest backdrop-blur">
              {projects[slide].kind}
            </span>
            <span className="absolute bottom-3 right-3 flex gap-1.5">
              {projects.map((_, i) => (
                <span key={i} className={`h-1 transition-all ${i === slide ? 'w-5 bg-white' : 'w-1.5 bg-white/50'}`} />
              ))}
            </span>
          </button>
        </Card>

        <section className="flex shrink-0 items-center justify-between gap-4 bg-cobalt px-5 py-3 text-white">
          {[
            ['9+', 'Years'],
            ['60', 'Products'],
            ['12', 'Awards'],
          ].map(([n, l]) => (
            <div key={l} className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-semibold leading-none tracking-tight">{n}</span>
              <span className="font-label text-[11px] font-medium uppercase tracking-[0.14em] text-white/75">{l}</span>
            </div>
          ))}
        </section>

        <Card className="shrink-0" eyebrow="Stack" title="Tools I use" icon="tool">
          <div className="relative flex items-center overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
            <div className="marquee flex w-max gap-2">
              {[...tools, ...tools].map((tool, i) => (
                <span key={i} className="flex items-center gap-2 border border-line bg-paper/50 py-1.5 pl-1.5 pr-3 text-sm">
                  <span className="grid size-6 place-items-center bg-ink text-xs font-semibold text-card">{tool[0]}</span>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

/* ---------- Portfolio ---------- */
function Portfolio() {
  const rail = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const update = () => {
    const el = rail.current
    if (!el) return
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }

  useEffect(() => {
    const el = rail.current
    if (!el) return
    update()
    // Map vertical wheel to horizontal travel so the page itself never scrolls.
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault()
        el.scrollLeft += e.deltaY
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('wheel', onWheel)
      window.removeEventListener('resize', update)
    }
  }, [])

  const nudge = (dir: number) => {
    const el = rail.current
    if (!el) return
    const card = el.querySelector('article')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 12), behavior: 'smooth' })
  }

  return (
    <div className="rise flex h-full flex-col gap-3">
      <div className="flex shrink-0 items-center justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <h2 className="font-display text-xl font-semibold tracking-tight">Selected work</h2>
          <span className="font-label text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            {projects.length} projects · 2021 — 2025
          </span>
        </div>
        <div className="flex">
          {(['left', 'right'] as const).map((d) => {
            const disabled = d === 'left' ? edge.start : edge.end
            return (
              <button
                key={d}
                onClick={() => nudge(d === 'left' ? -1 : 1)}
                disabled={disabled}
                aria-label={d === 'left' ? 'Previous projects' : 'Next projects'}
                className="-ml-px grid size-9 place-items-center border border-line bg-card transition first:ml-0 hover:bg-ink hover:text-card disabled:pointer-events-none disabled:opacity-40"
              >
                <Icon name={d} />
              </button>
            )
          })}
        </div>
      </div>

      <div
        ref={rail}
        onScroll={update}
        className="flex min-h-[28rem] flex-1 snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain [scrollbar-width:none] lg:min-h-0 [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((p, i) => (
          <article
            key={p.title}
            className="group relative flex w-[78%] shrink-0 snap-start flex-col overflow-hidden text-white sm:w-[45%] lg:w-[calc((100%-3rem)/4.35)]"
            style={{ backgroundColor: p.tint }}
          >
            <div className="relative min-h-0 flex-1 overflow-hidden">
              <img
                src={p.img}
                alt={`${p.title} — ${p.kind}`}
                className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end gap-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-3xl font-semibold leading-none tracking-tight">{p.metric}</span>
                  <span className="font-label text-[11px] font-medium uppercase tracking-[0.14em] text-white/70">
                    {p.metricLabel}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-white/85">{p.blurb}</p>
                <a
                  href="#"
                  className="flex w-fit items-center gap-1.5 bg-white px-3 py-2 text-xs font-semibold text-ink transition hover:bg-cobalt hover:text-white"
                >
                  View case study <Icon name="arrow" className="size-3.5" />
                </a>
              </div>
            </div>
            <footer className="flex shrink-0 items-center gap-3 px-4 py-3.5">
              <span className="grid size-9 shrink-0 place-items-center border border-white/50 text-lg font-semibold">
                {i + 1}
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate font-label text-[11px] font-medium uppercase tracking-[0.14em] text-white/75">
                  {p.kind}
                </p>
                <p className="truncate text-lg font-semibold uppercase tracking-wide">{p.title}</p>
              </div>
              <span className="ml-auto shrink-0 text-xs text-white/60">{p.year}</span>
            </footer>
          </article>
        ))}
      </div>
    </div>
  )
}

/* ---------- About ---------- */
function About() {
  const [mode, setMode] = useState<'education' | 'experience'>('education')
  const items = journey[mode]

  return (
    <div className="rise grid h-full gap-3 lg:grid-cols-3">
      {/* About me */}
      <Card eyebrow="About me" title="Theo Marlow" icon="user">
        <div className="flex flex-1 flex-col gap-2.5 p-4">
          <div className="flex shrink-0 gap-2.5">
            <img src="/images/portrait.png" alt="Theo Marlow" className="size-16 shrink-0 object-cover" />
            <div className="flex min-w-0 flex-1 items-center justify-between gap-2 border border-line px-4">
              <div className="min-w-0">
                <p className="truncate text-lg font-semibold leading-tight">Theo Marlow</p>
                <p className="text-sm text-muted">Product Designer</p>
              </div>
              <a href="#" aria-label="Open profile" className="grid size-8 shrink-0 place-items-center border border-line transition hover:bg-ink hover:text-card">
                <Icon name="arrow" />
              </a>
            </div>
          </div>
          <div className="flex min-h-28 flex-1 flex-col justify-between gap-3 border border-line p-5">
            <p className="text-[15px] leading-relaxed text-ink/80">
              A designer who listens first. I help teams build functional, simple, human-centred products that people trust and enjoy using every day.
            </p>
            <p className="self-end text-2xl font-medium italic text-muted/80">Theo</p>
          </div>
          <div className="flex shrink-0 items-center justify-center gap-2 border border-line py-2 text-sm">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
              <span className="relative size-2 rounded-full bg-emerald-500" />
            </span>
            Available for work
          </div>
          <div className="flex shrink-0 items-center justify-center gap-2 border border-line py-2 text-sm">
            <Icon name="pin" className="size-3.5" /> Lisbon, PT
          </div>
          <a href="#" className="flex shrink-0 items-center justify-center gap-2 bg-ink py-2.5 text-sm font-medium text-card transition hover:bg-cobalt">
            <Icon name="download" className="size-3.5" /> Download Resume
          </a>
        </div>
      </Card>

      {/* Journey */}
      <Card eyebrow="Experience and education" title="My journey" icon="list">
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="flex min-h-0 flex-1 gap-2.5">
            <div className="relative w-6 shrink-0 border border-line">
              <span className="absolute inset-y-6 left-1/2 w-px -translate-x-1/2 bg-line" />
            </div>
            <ul key={mode} className="fade flex min-w-0 flex-1 flex-col border border-line">
              {items.map((it) => (
                <li key={it.title} className="relative flex flex-1 items-center gap-4 px-4 py-2">
                  <span className="absolute -left-[26px] top-1/2 size-1.5 -translate-y-1/2 bg-ink" />
                  <span className="grid size-10 shrink-0 place-items-center border border-line">
                    <Icon name={mode === 'education' ? 'cap' : 'briefcase'} className="size-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{it.title}</p>
                    <p className="truncate text-sm text-muted">
                      {it.sub} <span className="px-1">·</span> {it.year}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-2 border border-line p-2">
            {(['education', 'experience'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={`flex items-center justify-center gap-2 py-2 text-sm capitalize transition ${
                  mode === m ? 'bg-ink text-card' : 'border border-line text-muted hover:text-ink'
                }`}
              >
                <Icon name={m === 'education' ? 'cap' : 'briefcase'} className="size-3.5" />
                {m}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Teams */}
      <Card eyebrow="Amazing" title="Teams I've been with" icon="globe">
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="grid shrink-0 grid-cols-2 gap-2">
            {[
              ['9', 'Years', 'experience'],
              ['50+', 'Satisfied', 'clients'],
            ].map(([n, a, b]) => (
              <div key={n} className="flex items-stretch border border-line">
                <span className="grid min-w-14 place-items-center border-r border-line px-3 text-2xl font-semibold text-cobalt">{n}</span>
                <span className="flex flex-col justify-center px-3 text-[11px] font-medium uppercase leading-tight tracking-[0.1em]">
                  <span className="text-muted">{a}</span>
                  {b}
                </span>
              </div>
            ))}
          </div>
          <div className="grid min-h-40 flex-1 grid-cols-2 gap-2 border border-line p-2">
            {clients.map((c) => (
              <div key={c.name} className="grid place-items-center border border-line bg-paper/40 text-xl transition hover:bg-card">
                <span className={c.cls}>{c.name}</span>
              </div>
            ))}
          </div>
          <div className="flex shrink-0 items-center justify-center gap-2 border border-line py-2 text-sm">
            <Icon name="globe" className="size-3.5" /> Worldwide
          </div>
        </div>
      </Card>
    </div>
  )
}

/* ---------- Connect ---------- */
function Connect() {
  const [copied, setCopied] = useState(false)
  const [budget, setBudget] = useState('$10–25k')
  const [form, setForm] = useState({ name: '', message: '' })

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable */
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const body = `${form.message}\n\nBudget: ${budget}\n— ${form.name}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project enquiry from ${form.name}`)}&body=${encodeURIComponent(body)}`
  }

  const input = 'w-full border border-line bg-paper/40 px-3 py-2.5 text-sm outline-none transition placeholder:text-muted/70 focus:border-cobalt'

  return (
    <div className="rise grid h-full gap-3 lg:grid-cols-12">
      <Card className="lg:col-span-6" dark>
        <div className="flex flex-1 flex-col justify-between gap-8 p-6 lg:p-8">
          <p className="font-label font-medium text-[11px] uppercase tracking-[0.14em] text-white/50">Connect — 04</p>
          <h2 className="font-display font-semibold tracking-tight text-[clamp(2.2rem,4.4vw,4.6rem)] leading-[1.05]">
            Have a product that deserves to feel <em className="not-italic text-[#8f9bff]">effortless?</em>
          </h2>
          <div className="space-y-4">
            <button
              onClick={copy}
              className="group flex w-full items-center justify-between border border-white/15 px-4 py-3.5 text-left transition hover:border-white/40"
            >
              <span className="text-lg">{EMAIL}</span>
              <span className="flex items-center gap-2 font-label font-medium text-[11px] uppercase tracking-widest text-white/60">
                <Icon name={copied ? 'check' : 'copy'} className="size-4" />
                {copied ? 'Copied' : 'Copy'}
              </span>
            </button>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {['LinkedIn', 'Dribbble', 'Read.cv', 'X / Twitter'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="flex items-center justify-between border border-white/10 px-3 py-2.5 text-sm transition hover:bg-white hover:text-ink"
                >
                  {s} <Icon name="arrow" className="size-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Card>
      <Card className="lg:col-span-6" eyebrow="Reply within 24h" title="Start a project" icon="mail">
        <form onSubmit={submit} className="flex flex-1 flex-col gap-4 p-6 lg:p-8">
          <label className="block space-y-1.5">
            <Mono>Your name</Mono>
            <input
              required
              className={input}
              placeholder="Jane Cooper"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <div className="space-y-1.5">
            <Mono>Budget</Mono>
            <div className="flex flex-wrap gap-2">
              {['< $10k', '$10–25k', '$25–50k', '$50k+'].map((b) => (
                <button
                  type="button"
                  key={b}
                  onClick={() => setBudget(b)}
                  className={`border px-3 py-2 text-sm transition ${
                    budget === b ? 'border-cobalt bg-cobalt text-white' : 'border-line hover:border-ink/40'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
          <label className="flex min-h-28 flex-1 flex-col space-y-1.5">
            <Mono>Tell me about it</Mono>
            <textarea
              required
              className={`${input} flex-1 resize-none`}
              placeholder="What are you building, and where does it hurt?"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>
          <button className="flex items-center justify-center gap-2 bg-ink py-3 text-sm font-medium text-card transition hover:bg-cobalt">
            Send enquiry <Icon name="arrow" className="size-4" />
          </button>
        </form>
      </Card>
    </div>
  )
}

/* ---------- App ---------- */
export default function App() {
  const [tab, setTab] = useState<Tab>('home')
  const time = useClock()

  return (
    <div className="flex min-h-dvh flex-col gap-3 p-3 lg:h-dvh lg:overflow-hidden lg:p-5">
      <nav className="grid shrink-0 grid-cols-4 border border-line bg-card">
        {tabs.map((t) => {
          const active = tab === t.id
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              aria-current={active ? 'page' : undefined}
              className={`group flex items-center gap-3 border-l border-line px-3 py-3 text-left first:border-l-0 sm:px-5 sm:py-4 ${
                active ? 'bg-ink text-card' : 'hover:bg-paper/70'
              }`}
            >
              <span
                className={`hidden size-8 shrink-0 place-items-center border sm:grid ${
                  active ? 'border-cobalt bg-cobalt text-white' : 'border-line'
                }`}
              >
                <Icon name={t.icon} />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider sm:text-sm">{t.label}</span>
              <span className={`ml-auto hidden font-label font-medium text-[11px] md:block ${active ? 'text-white/40' : 'text-muted'}`}>
                {t.n}
              </span>
            </button>
          )
        })}
      </nav>

      <main key={tab} className="min-h-0 flex-1">
        {tab === 'home' && <Home go={setTab} />}
        {tab === 'portfolio' && <Portfolio />}
        {tab === 'about' && <About />}
        {tab === 'connect' && <Connect />}
      </main>

      <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-line pt-3 text-xs">
        <a href="#" className="flex items-center gap-2 font-semibold uppercase tracking-wider transition hover:text-cobalt">
          <Icon name="download" /> Download PDF Portfolio
        </a>
        <span className="flex items-center gap-4 font-label font-medium text-[11px] uppercase tracking-[0.14em] text-muted">
          <span className="flex items-center gap-1.5">
            <Icon name="clock" className="size-3.5" /> Lisbon {time}
          </span>
          <span>© 2026 Theo Marlow</span>
        </span>
      </footer>
    </div>
  )
}
