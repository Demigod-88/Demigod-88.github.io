import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent, ReactNode } from 'react'
import { ParticleArt, PipelineArt } from './Artwork'
import { projects } from './projects'
import type { Project } from './projects'
import SkillsGalaxy from './SkillsGalaxy'
import { experience } from './experience'

const iconPaths = {
  down: 'm6 9 6 6 6-6', arrow: 'M4 12h15m-6-6 6 6-6 6', out: 'M6 18 18 6M8 6h10v10',
  up: 'M12 19V5m-6 6 6-6 6 6', close: 'm6 6 12 12M18 6 6 18',
  layers: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7', sun: 'M12 3v2m0 14v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42 1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z', moon: 'M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z', book: 'M12 6v15m0-15C9 4 6 3 3 4v15c3-1 6 0 9 2 3-2 6-3 9-2V4c-3-1-6 0-9 2Z',
}
function Icon({ name, size = 18 }: { name: keyof typeof iconPaths; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={iconPaths[name]}/></svg>
}

function Mark() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="m12 2 8.6 5v10L12 22l-8.6-5V7L12 2Z M3.4 7 12 12l8.6-5M12 12v10M8 4.3l8.6 5V14" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round"/>
    <circle cx="12" cy="12" r="1.4" fill="currentColor"/>
  </svg>
}

function moveEffect(event: PointerEvent<HTMLElement>, kind: 'tilt' | 'magnet') {
  if (event.pointerType !== 'mouse' || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
  const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - left) / width - .5
  const y = (event.clientY - top) / height - .5
  const style = event.currentTarget.style
  style.setProperty('--mx', `${x * (kind === 'tilt' ? 12 : 16)}${kind === 'tilt' ? 'deg' : 'px'}`)
  style.setProperty('--my', `${y * (kind === 'tilt' ? -12 : 14)}${kind === 'tilt' ? 'deg' : 'px'}`)
}
function resetEffect(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--mx')
  event.currentTarget.style.removeProperty('--my')
}
const focusNav = 'inline-flex min-h-11 items-center rounded-lg px-3 text-sm text-[#c4bdd4] transition hover:bg-white/8 hover:text-white sm:px-4'
const kicker = 'font-mono text-xs font-medium tracking-[.19em] uppercase'
const container = 'mx-auto w-full max-w-[1376px] px-5 sm:px-9 lg:px-14'

function MagneticLink({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <a href={href} onPointerMove={e => moveEffect(e, 'magnet')} onPointerLeave={resetEffect}
    className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border px-5 text-sm font-semibold transition duration-200 motion-safe:[transform:translate(var(--mx,0px),var(--my,0px))] ${secondary ? 'border-[#403550] bg-[#171220]/80 text-[#ece4ff] hover:border-[#9472d5] hover:bg-[#231936]' : 'border-[#b792ff] bg-[#b38bff] text-[#160c27] shadow-[0_0_28px_#a36aff36,inset_0_1px_0_#ffffff53] hover:bg-[#c7aaff]'}`}>
    {children}
  </a>
}

function Book({ project, open }: { project: Project; open: () => void }) {
  const vars = { '--cover': project.dark, '--ink': project.color, '--glow': project.glow } as CSSProperties
  return <button type="button" onClick={open} onPointerMove={e => moveEffect(e, 'tilt')} onPointerLeave={resetEffect}
      aria-haspopup="dialog" aria-label={`Open ${project.title}: ${project.status}`} style={vars}
      className="group relative w-full min-w-0 cursor-pointer rounded-xl border border-[#2b243b] bg-[#11101c]/90 p-3 text-left transition duration-300 [perspective:700px] hover:border-[var(--ink)] hover:bg-[#171325] sm:p-4">
    <div className="relative mx-1 mt-1 mb-5 h-[196px] sm:mx-2 sm:h-[215px]">
      <div className="absolute inset-x-4 bottom-[-9px] h-5 rounded-[50%] bg-[var(--glow)] opacity-55 blur-lg transition group-hover:opacity-90"/>
      <div className="absolute inset-0 rounded-r-lg transition duration-300 motion-safe:[transform:rotateY(-8deg)] motion-safe:group-hover:[transform:translateY(-8px)_rotateX(var(--my,0deg))_rotateY(calc(-8deg_+_var(--mx,0deg)))] [transform-style:preserve-3d]">
        <div className="absolute inset-y-1 right-[-6px] w-3 rounded-r border-y border-r border-white/20 bg-[repeating-linear-gradient(90deg,#5e536f_0px,#5e536f_1px,#303040_2px,#303040_3px)]"/>
        <div className="absolute inset-0 overflow-hidden rounded-l-sm rounded-r-lg border border-white/18 bg-[linear-gradient(145deg,var(--cover),#100f20_105%)] shadow-[0_10px_22px_#0008,inset_0_1px_0_#ffffff22]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_52%_56%,var(--glow),transparent_72%)] opacity-65"/>
          <div className="absolute inset-0 bg-[radial-gradient(circle,#ffffff30_.65px,transparent_.8px)] bg-[size:10px_10px] opacity-45"/>
          <div className="absolute inset-y-0 left-0 w-3 border-r border-white/15 bg-[linear-gradient(90deg,#08071375,#ffffff1d,#08071340)]"/>
          <div className="absolute inset-y-3 right-3 left-6 rounded-sm border border-white/15"/>
          <div className="absolute top-5 right-5 left-8 flex items-center justify-between gap-1 font-mono text-xs tracking-widest text-[var(--ink)]"><span>VOL. {project.id}</span><span aria-hidden="true">✦</span></div>
          <div className="absolute top-[26%] left-1/2 h-[51%] w-[56%] -translate-x-[47%] text-[var(--ink)] drop-shadow-[0_0_7px_var(--ink)]"><ParticleArt art={project.art}/></div>
          <div className="absolute right-5 bottom-5 left-8 flex items-center gap-2" aria-hidden="true"><span className="h-px flex-1 bg-[var(--ink)] opacity-35"/><span className="h-2 w-6 bg-[repeating-linear-gradient(90deg,var(--ink)_0px,var(--ink)_1px,transparent_1px,transparent_3px)] opacity-65"/></div>
        </div>
      </div>
    </div>
    <div className="flex items-start justify-between gap-1">
      <div className="min-w-0"><h3 className="font-display text-[17px] font-bold leading-tight tracking-tight text-[#f5f0ff]">{project.title}</h3><p className="mt-1.5 text-sm text-[#b7aec8]">{project.category}</p></div>
      <span className="grid size-8 shrink-0 place-items-center rounded-md border border-[#3a3149] text-[#c3afd9] transition group-hover:border-[var(--ink)] group-hover:text-[var(--ink)]"><Icon name="out" size={15}/></span>
    </div>
    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/9 pt-3">
      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-xs ${project.status === 'Live' ? 'border-[#2b5b52] bg-[#122b28] text-[#8ff4d9]' : project.status === 'In progress' ? 'border-[#59447a] bg-[#241936] text-[#d9bbff]' : 'border-[#453e55] bg-[#221d2d] text-[#c9c1d6]'}`}><span className="size-1.5 rounded-full bg-current"/>{project.status}</span>
    </div>
  </button>
}

function ProjectDialog({ project, close }: { project: Project; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = previous
    }
  }, [])
  return <dialog ref={ref} aria-labelledby="chapter-title" onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }}
    className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-auto rounded-2xl border border-[#514068] bg-[#151021] p-0 text-[#f3effa] shadow-[0_24px_100px_#000b] backdrop:bg-[#080611]/85 backdrop:backdrop-blur-md">
    <div className="relative grid motion-safe:animate-[book-open_.45s_ease-out_both] sm:grid-cols-[.8fr_1.2fr]" style={{ '--ink': project.color, '--cover': project.dark } as CSSProperties}>
      <button type="button" autoFocus onClick={close} aria-label="Close project" className="absolute top-3 right-3 z-10 grid size-11 cursor-pointer place-items-center rounded-lg border border-white/20 bg-[#1d162a] hover:bg-[#38274b]"><Icon name="close"/></button>
      <div className="relative flex min-h-52 flex-col justify-between gap-6 overflow-hidden border-b border-white/15 bg-[radial-gradient(ellipse_at_center,var(--cover),#100c19)] p-6 text-[var(--ink)] sm:min-h-[440px] sm:border-r sm:border-b-0">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#ffffff30_.65px,transparent_.8px)] bg-[size:11px_11px] opacity-45"/>
        <p className={kicker}>Volume {project.id}</p>
        <div className="mx-auto h-28 w-32 drop-shadow-[0_0_9px_var(--ink)] sm:h-52 sm:w-48"><ParticleArt art={project.art} animate/></div>
        <p className={kicker}>{project.category}</p>
      </div>
      <div className="p-6 sm:p-9 sm:pt-14">
        <p className={`${kicker} mb-3 text-[var(--ink)]`}>{project.status} / Case study preview</p>
        <h2 id="chapter-title" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h2>
        <p className="mt-4 leading-relaxed text-[#c7bfd6]">{project.description}</p>
        <h3 className="mt-6 font-mono text-sm font-medium text-[#e0d0fb]">Project scope</h3>
        <ul className="mt-2 grid grid-cols-1 gap-2 text-sm text-[#c7bfd6] min-[390px]:grid-cols-2">
          {project.scope.map((item, i) => <li key={item} className="flex items-baseline gap-2 rounded-md border border-white/10 bg-white/4 p-2"><span className="font-mono text-[var(--ink)]">0{i+1}</span>{item}</li>)}
        </ul>
        {project.tools.length > 0 && <><h3 className="mt-5 font-mono text-sm font-medium text-[#e0d0fb]">Technologies</h3><div className="mt-2 flex flex-wrap gap-2">{project.tools.map(tool => <span className="rounded-full border border-[#514068] px-2.5 py-1 text-sm text-[#d9cdeb]" key={tool}>{tool}</span>)}</div></>}
      </div>
    </div>
  </dialog>
}

export default function App() {
  const [project, setProject] = useState<Project | null>(null)
  const [filter, setFilter] = useState('All projects')
  const [scrolled, setScrolled] = useState(false)
  const [pipelinePlaying, setPipelinePlaying] = useState(true)
  const [preference, setPreference] = useState<'system' | 'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme')
      return saved === 'dark' || saved === 'light' ? saved : 'system'
    } catch { return 'system' }
  })
  const [systemTheme, setSystemTheme] = useState<'dark' | 'light'>(() => matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
  const theme = preference === 'system' ? systemTheme : preference
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: light)')
    const sync = () => setSystemTheme(media.matches ? 'light' : 'dark')
    media.addEventListener('change', sync)
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    try {
      if (preference === 'system') localStorage.removeItem('portfolio-theme')
      else localStorage.setItem('portfolio-theme', preference)
    } catch { /* Theme still works when storage is unavailable. */ }
    return () => media.removeEventListener('change', sync)
  }, [preference, theme])
  const [showTullowProjects, setShowTullowProjects] = useState(false)
  const tullowProjects = useRef<HTMLDivElement>(null)
  const dropdown = useRef<HTMLDetailsElement>(null)
  const cursor = useRef<HTMLDivElement>(null)
  const spotlight = useRef<HTMLDivElement>(null)
  const section = useRef<HTMLElement>(null)
  const bookTrigger = useRef<HTMLElement | null>(null)
  const visible = filter === 'All projects' ? projects : projects.filter(item => item.status === filter)
  const filters = ['All projects', 'In progress', 'Pending']

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 420)
    const onPointer = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const at = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      if (cursor.current) { cursor.current.style.transform = at; cursor.current.style.opacity = '1' }
      if (spotlight.current) { spotlight.current.style.transform = at; spotlight.current.style.opacity = '1' }
    }
    const hide = () => {
      if (cursor.current) cursor.current.style.opacity = '0'
      if (spotlight.current) spotlight.current.style.opacity = '0'
    }
    const outside = (e: MouseEvent) => { if (dropdown.current && !dropdown.current.contains(e.target as Node)) dropdown.current.open = false }
    const closeTullowProjects = (e: globalThis.PointerEvent) => { if (tullowProjects.current && !tullowProjects.current.contains(e.target as Node)) setShowTullowProjects(false) }
    const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const syncPointer = () => {
      window.removeEventListener('pointermove', onPointer)
      if (motion.matches) window.addEventListener('pointermove', onPointer, { passive: true })
      else hide()
    }
    syncPointer()
    motion.addEventListener('change', syncPointer)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    document.addEventListener('click', outside)
    document.addEventListener('pointerdown', closeTullowProjects)
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('motion-safe:animate-[rise-in_.75s_ease-out_both]')
        observer.unobserve(entry.target)
      }
    }, { threshold: .12 })
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))
    return () => {
      motion.removeEventListener('change', syncPointer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('blur', hide)
      document.documentElement.removeEventListener('pointerleave', hide)
      document.removeEventListener('click', outside)
      document.removeEventListener('pointerdown', closeTullowProjects)
      observer.disconnect()
    }
  }, [])

  return <div id="top" data-theme={theme} tabIndex={-1} className="relative min-h-screen bg-[#111315] text-[#F1F0EA]">
    <a href="#main" className="sr-only fixed top-2 left-2 z-60 rounded-lg bg-[#c7aaff] p-3 text-[#100b1c] focus:not-sr-only">Skip to content</a>
    <div ref={spotlight} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-10 opacity-0"><div className="size-[480px] -translate-1/2 rounded-full bg-[radial-gradient(circle,#E6AD5518,transparent_66%)]"/></div>
    <div ref={cursor} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-60 opacity-0"><div className="size-6 -translate-1/2 rounded-full border border-[#E6AD55]/65 shadow-[0_0_14px_#E6AD555c]"/></div>
    <header className="sticky top-0 z-30 border-b border-[#272132] bg-[#0d0a17]/90 backdrop-blur-xl">
      <nav aria-label="Main navigation" className={`${container} flex min-h-[68px] flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2`}>
        <a href="#top" className="inline-flex min-h-11 items-center gap-2.5 rounded-md font-display text-[16px] font-bold tracking-tight hover:text-[#d1b7ff]">
          <span className="grid size-9 place-items-center rounded-lg border border-[#614291] bg-[#201334] text-[#be9bff]"><Mark/></span>
          Pipeline<span className="-ml-[6px] text-[#bd98ff]">folio</span>
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          <a href="#top" className={`${focusNav} hidden sm:inline-flex`}>Home</a>
          <details ref={dropdown} className="group relative" onKeyDown={e => {
            if (e.key === 'Escape' && dropdown.current?.open) {
              dropdown.current.open = false
              dropdown.current.querySelector('summary')?.focus()
            }
          }}>
            <summary className={`${focusNav} cursor-pointer list-none gap-1.5 [&::-webkit-details-marker]:hidden`}>Projects<span className="transition group-open:rotate-180"><Icon name="down" size={14}/></span></summary>
            <div className="absolute top-full right-0 mt-2 w-44 rounded-lg border border-[#423454] bg-[#171222] p-1.5 shadow-xl">
              {filters.map(item => <a key={item} href="#projects" onClick={() => {
                setFilter(item)
                if (dropdown.current) dropdown.current.open = false
                section.current?.focus({ preventScroll: true })
              }} className={`flex min-h-11 items-center rounded-md px-3 text-sm transition hover:bg-[#2b1d40] ${item === filter ? 'text-[#d7baff]' : 'text-[#eee7fa]'}`}>{item}</a>)}
            </div>
          </details>
          <a href="#skills" className={focusNav}>Skills</a>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setPreference(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} title={preference === 'system' ? 'Following system theme' : 'Manual theme preference'} className="grid size-10 place-items-center rounded-lg border border-white/15 bg-white/8 text-[#E6AD55] backdrop-blur-2xl transition hover:border-[#E6AD55]"><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17}/></button>
          <a href="#contact" className="hidden min-h-11 items-center gap-2 rounded-lg border border-[#5B4A32] bg-[#29231A]/80 px-3 text-sm font-semibold text-[#F1D2A0] backdrop-blur-2xl transition hover:border-[#E6AD55] sm:inline-flex"><Icon name="mail" size={16}/> Contact</a>
        </div>
      </nav>
    </header>
    <main id="main" tabIndex={-1}>
      <section aria-labelledby="hero-heading" className="relative isolate border-b border-[#272033] bg-[radial-gradient(ellipse_at_73%_46%,#1b1034_0%,#100b1d_38%,#0b0913_76%)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,#ab80ef60_.7px,transparent_1px)] bg-[size:20px_20px] opacity-35 [mask-image:linear-gradient(90deg,transparent_10%,#000_58%,transparent_100%)]"/>
        <div className={`${container} grid min-h-[485px] items-center gap-5 pt-12 pb-5 lg:grid-cols-[.85fr_1.15fr] lg:gap-0 lg:py-14`}>
          <div className="relative z-10">
            <p className={`${kicker} inline-flex min-h-8 items-center gap-2 rounded-full border border-[#4b3566] bg-[#1c122c] px-3 text-[#d5b7ff]`}><span className="size-1.5 rounded-full bg-[#bb93ff] shadow-[0_0_9px_#c387ff]"/> Data Engineer · Analytics Engineer</p>
            <h1 id="hero-heading" className="mt-5 font-display text-[clamp(2.65rem,5.15vw,5.1rem)] font-bold leading-[1.04] tracking-[-.065em]">Hubert<br/><span className="bg-[linear-gradient(100deg,#E6AD55_5%,#C68A3D_48%,#9CCBD6_105%)] bg-clip-text text-transparent">Nkrumah.</span></h1>
            <p className="mt-5 max-w-[390px] text-[16px] leading-[1.7] text-[#bfb5d0]">I am an engineering graduate with experience in well engineering, fuel supply operations and technical problem-solving. I build dashboards, automate workflows and develop data engineering projects that turn operational data into useful decisions.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <MagneticLink href="#projects">Explore projects <Icon name="arrow" size={17}/></MagneticLink>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[740px] lg:scale-[1.03]">
            <div className="absolute top-[5%] right-1.5 flex items-center gap-2 rounded-full border border-[#28504e] bg-[#0d2026]/90 px-2.5 py-1 font-mono text-xs text-[#8ff4df] sm:right-3"><span className="size-1.5 rounded-full bg-[#67ebd0] shadow-[0_0_8px_#66ffdc]"/> DATA PIPELINE</div>
            <PipelineArt playing={pipelinePlaying}/>
            <div aria-hidden="true" className="-mt-[5%] mb-3 flex justify-around gap-1 font-mono text-xs text-[#d1baf2] lg:hidden"><span>01 / Raw data</span><span>02 / Process</span><span className="text-[#8ff2e0]">03 / Insights</span></div>
            <div className="flex justify-end lg:absolute lg:right-2 lg:bottom-0">
              <button type="button" onClick={() => setPipelinePlaying(v => !v)} className="hidden min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#3e304f] bg-[#171023]/95 px-3 text-sm text-[#e4d7f5] transition hover:border-[#a77de3] motion-safe:inline-flex">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">{pipelinePlaying ? <path d="M6 3v10m4-10v10"/> : <path d="m6 3 6 5-6 5Z"/>}</svg>
                {pipelinePlaying ? 'Pause pipeline' : 'Resume pipeline'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" ref={section} tabIndex={-1} aria-labelledby="projects-heading" className={`${container} scroll-mt-32 py-11 sm:py-13`}>
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className={`${kicker} flex items-center gap-2 text-[#c6a5ff]`}><span className="h-px w-6 bg-[#ad83ef]"/> 01 / Selected work</p>
            <h2 id="projects-heading" className="mt-2 font-display text-4xl font-bold tracking-[-.045em] sm:text-[44px]">The Project Library</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#bfb5d0] sm:text-base">Explore six data engineering projects, their scope, status and technologies.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span aria-live="polite" className="font-mono text-xs tracking-widest text-[#baa9d2]">{String(visible.length).padStart(2, '0')} PROJECTS</span>
            <div className="relative">
              <select aria-label="Filter projects by status" value={filter} onChange={e => setFilter(e.target.value)} className="min-h-11 cursor-pointer appearance-none rounded-lg border border-[#3a3049] bg-[#171220] py-2 pr-9 pl-3 text-sm text-[#e9def7] hover:border-[#a77ae3]">
                {filters.map(item => <option key={item}>{item}</option>)}
              </select>
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[#bf9ce9]"><Icon name="down" size={15}/></span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 min-[510px]:grid-cols-2 lg:grid-cols-4" data-reveal>
          {visible.map(item => <Book key={item.id} project={item} open={() => {
            bookTrigger.current = document.activeElement as HTMLElement
            setProject(item)
          }}/>)}
        </div>
      </section>

      <section id="experience" aria-labelledby="experience-heading" className={`${container} scroll-mt-28 py-11 sm:py-13`}>
        <div className="mb-6">
          <p className={`${kicker} flex items-center gap-2 text-[#c6a5ff]`}><span className="h-px w-6 bg-[#ad83ef]"/> 02 / Experience</p>
          <h2 id="experience-heading" className="mt-2 font-display text-4xl font-bold tracking-[-.045em] sm:text-[44px]">Where I’ve worked</h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#bfb5d0] sm:text-base">Experience across well engineering, fuel supply operations and security operations.</p>
        </div>
        <div className="grid gap-3" data-reveal>
          {experience.map(item => <article key={item.id} className="overflow-hidden rounded-xl border border-[#382b4a] bg-[linear-gradient(120deg,#171122,#100d19)] p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-display text-lg font-bold text-[#f3effb]">{item.role}</h3><p className="mt-1 text-sm text-[#c2b5d2]">{item.organisation}</p></div><span className="font-mono text-xs text-[#b9a8ce]">{item.period} · {item.type}</span></div>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#c9c0d6]">{item.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">{item.tools.map(tool => <span key={tool} className="rounded-full border border-[#514068] px-2.5 py-1 text-xs text-[#d9cdeb]">{tool}</span>)}</div>
            {item.projects && <div ref={tullowProjects} className="mt-4"><button type="button" aria-expanded={showTullowProjects} onClick={() => setShowTullowProjects(value => !value)} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#594477] bg-[#211631] px-3.5 text-sm font-semibold text-[#dfcaff] transition hover:border-[#b38bff] hover:bg-[#2b1c40]">{showTullowProjects ? 'Hide projects' : 'See projects'}<span aria-hidden="true" className={`transition-transform ${showTullowProjects ? 'rotate-180' : ''}`}><Icon name="down" size={15}/></span></button>{showTullowProjects && <div className="mt-3 grid gap-2 md:grid-cols-2">{item.projects.map(project => <div key={project.title} className="rounded-lg border border-[#3b2d4e] bg-[#130f1e] p-3.5"><div className="flex items-start justify-between gap-3"><h5 className="font-semibold leading-snug text-[#f0e8fb]">{project.title}</h5><span className="shrink-0 rounded-full border border-[#28584f] bg-[#102722] px-2 py-0.5 font-mono text-[10px] text-[#8fe7d1]">{project.status}</span></div><p className="mt-2 text-sm leading-relaxed text-[#bdb2cd]">{project.summary}</p><div className="mt-3 flex flex-wrap gap-1.5">{project.tools.map(tool => <span key={tool} className="rounded border border-[#40334f] px-2 py-0.5 text-[11px] text-[#cbbbdc]">{tool}</span>)}</div></div>)}</div>}</div>}
          </article>)}
        </div>
      </section>

      <SkillsGalaxy/>

      <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-28 border-t border-[#2d253a] bg-[#100c19]">
        <div className={`${container} flex flex-col justify-between gap-5 py-10 sm:flex-row sm:items-center`}>
          <div><p className={`${kicker} text-[#c6a5ff]`}>04 / Contact</p><h2 id="contact-heading" className="mt-2 font-display text-3xl font-bold tracking-tight">Let’s talk data.</h2><p className="mt-2 text-sm text-[#c1b7d2]">Takoradi, Ghana · Open to remote and international opportunities.</p></div>
          <div className="flex flex-wrap gap-3"><MagneticLink href="mailto:hubertlewellyn77@gmail.com" secondary><Icon name="mail" size={17}/> Email <Icon name="out" size={14}/></MagneticLink><MagneticLink href="https://linkedin.com/in/hubert-l-nkrumah" secondary>LinkedIn <Icon name="out" size={14}/></MagneticLink><MagneticLink href="https://github.com/Demigod-88" secondary><Icon name="code" size={17}/> GitHub <Icon name="out" size={14}/></MagneticLink></div>
        </div>
      </section>
    </main>
    <footer className="border-t border-[#292235]">
      <div className={`${container} flex flex-wrap items-center justify-between gap-2 py-4 text-sm text-[#bfb5d0]`}><span>Hubert Nkrumah · Data Engineering</span><span>Engineering, operations and data</span></div>
    </footer>
    {scrolled && <a href="#top" aria-label="Back to top" className="fixed right-4 bottom-4 z-20 grid size-12 place-items-center rounded-xl border border-[#7652ad] bg-[#211539]/95 text-[#e7d3ff] shadow-lg backdrop-blur transition hover:bg-[#3c2464] sm:right-7 sm:bottom-7"><Icon name="up"/></a>}
    {project && <ProjectDialog project={project} close={() => {
      setProject(null)
      requestAnimationFrame(() => bookTrigger.current?.focus({ preventScroll: true }))
    }}/>}
  </div>
}