import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { skillGroups, skills } from './skills'
import type { SkillGroup } from './skills'

type Skill = typeof skills[number]
const mono = 'font-mono text-xs font-medium tracking-[.16em] uppercase'
const tracks = [
  { rx: 244, ry: 86, angle: -25, color: '#E6AD55', duration: 60 },
  { rx: 239, ry: 83, angle: 25, color: '#9CCBD6', duration: -72 },
  { rx: 226, ry: 111, angle: 0, color: '#C6A36C', duration: 81 },
]
const featured = skills.filter(skill => skill.featured)
const simple = { dbt: 'FF694B', snowflake: '29B5E8', bigquery: '669DF6', duckdb: 'FFF000', databricks: 'FF3621', apachebeam: 'F58220', apachesuperset: '40C2D1', greatexpectations: 'FF6310', tableau: '69A8DB' } as Record<string, string>

function Badge({ skill, large = false }: { skill: Skill; large?: boolean }) {
  const [attempt, setAttempt] = useState(0)
  const brand = simple[skill.logo]
  const devicon = skill.logo === 'amazonwebservices' ? 'original-wordmark' : 'original'
  const sources = [
    ...(brand ? [`https://cdn.simpleicons.org/${skill.logo}/${brand}`] : []),
    `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/${skill.logo}/${skill.logo}-${devicon}.svg`,
  ]
  return <span aria-hidden="true" className={`${large ? 'size-8' : 'size-5'} relative grid shrink-0 place-items-center`} style={{ color: skill.color }}>
    {skill.logo === 'sql' ? <svg viewBox="0 0 24 24" className="size-full" fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 4 16 4 16 0v-13M4 12c0 4 16 4 16 0"/></svg>
      : skill.logo === 'powerbi' ? <svg viewBox="0 0 24 24" className="size-full"><rect x="15" y="2" width="6" height="20" rx="1.5" fill="#E4A900"/><rect x="9" y="7" width="7" height="15" rx="1.5" fill="#F2C811"/><rect x="3" y="12" width="7" height="10" rx="1.5" fill="#F8DC5D"/></svg>
      : !sources[attempt] ? <span className="font-mono text-xs font-bold">{skill.name.replace('Apache ', '').slice(0, 2).toUpperCase()}</span>
      : <img alt="" draggable={false} onError={() => setAttempt(i => i + 1)} className={`size-full object-contain ${skill.light ? 'brightness-0 invert' : ''}`} src={sources[attempt]}/>}
  </span>
}

function orbitPoint(index: number, count: number, time: number) {
  const track = tracks[index % tracks.length]
  const slots = Math.ceil((count - index % tracks.length) / tracks.length)
  const phase = 2 * Math.PI * (Math.floor(index / tracks.length) / slots + time / track.duration + (index % tracks.length) * .12)
  const a = track.angle * Math.PI / 180
  const x = track.rx * Math.cos(phase), y = track.ry * Math.sin(phase)
  return { x: 50 + (x * Math.cos(a) - y * Math.sin(a)) / 6, y: 50 + (x * Math.sin(a) + y * Math.cos(a)) / 3.6 }
}

function Orbit({ members, active, select, playing }: { members: Skill[]; active: Skill; select: (skill: Skill) => void; playing: boolean }) {
  const frame = useRef<HTMLDivElement>(null)
  const nodes = useRef<(HTMLButtonElement | null)[]>([])
  const elapsed = useRef(0)
  const hovered = useRef(false)
  useEffect(() => {
    if (!playing || !frame.current) return
    const motion = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)')
    let visible = false, request = 0, last = 0
    const draw = (now: number) => {
      if (last && !hovered.current && !frame.current?.contains(document.activeElement)) {
        elapsed.current += Math.min(now - last, 48) / 1000
        for (let i = 0; i < members.length; i++) {
          const { x, y } = orbitPoint(i, members.length, elapsed.current)
          const node = nodes.current[i]
          if (node) { node.style.left = `${x}%`; node.style.top = `${y}%` }
        }
      }
      last = now
      request = requestAnimationFrame(draw)
    }
    const sync = () => {
      cancelAnimationFrame(request)
      last = 0
      if (motion.matches && visible) request = requestAnimationFrame(draw)
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(frame.current)
    motion.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', sync)
      cancelAnimationFrame(request)
    }
  }, [members.length, playing])

  return <div ref={frame} className="relative isolate h-[300px] overflow-hidden rounded-xl border border-[#3c2e55] bg-[radial-gradient(ellipse_at_center,#2a1847_0%,#151023_39%,#0e0c18_76%)] sm:h-[380px]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(#a581ed11_1px,transparent_1px),linear-gradient(90deg,#a581ed11_1px,transparent_1px)] bg-[size:26px_26px] [mask-image:radial-gradient(ellipse,#000,transparent_86%)]"/>
    <div className="absolute top-4 left-4 z-10 flex items-center gap-2 font-mono text-xs text-[#cbb4f1]"><span className="size-1.5 rounded-full bg-[#9f7cec] shadow-[0_0_12px_#ad80ff]"/> H / ORBITAL MAP</div>
    <div className="absolute right-4 bottom-4 font-mono text-xs text-[#c3aedf]">{String(members.length).padStart(2, '0')} IN ORBIT</div>
    <svg aria-hidden="true" viewBox="0 0 600 360" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full">
      {Array.from({ length: 78 }, (_, i) => <circle key={i} cx={18 + i * 173 % 568} cy={16 + i * 89 % 328} r={i % 8 === 0 ? 1.45 : .7} fill={i % 7 ? '#c29dff' : '#81ecd9'} opacity={.15 + i % 5 / 10}/>)}
      {tracks.map(({ rx, ry, angle, color }) => <g key={angle} transform={`rotate(${angle} 300 180)`}>
        <ellipse cx="300" cy="180" rx={rx} ry={ry} fill="none" stroke={color} strokeOpacity=".15" strokeWidth="5"/>
        <ellipse cx="300" cy="180" rx={rx} ry={ry} fill="none" stroke={color} strokeOpacity=".62" strokeWidth="1" strokeDasharray="3 4"/>
      </g>)}
      <path d="M300 97v28m0 110v28m-83-83h28m110 0h28" stroke="#ac83e6" strokeOpacity=".46" strokeDasharray="2 4"/>
    </svg>
    <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 grid size-16 -translate-1/2 place-items-center rounded-full border border-[#ae80ff] bg-[radial-gradient(circle_at_35%_30%,#7650b5,#38215d_64%,#210f3b)] font-display text-[30px] font-bold text-[#fcf4ff] shadow-[0_0_30px_#a263f989,0_0_0_8px_#a263f91a,inset_0_0_15px_#c79bfa50] sm:size-20 sm:text-4xl">H<span className="absolute top-2 left-3 font-mono text-xs font-normal text-[#f1dcff] sm:top-2.5 sm:left-4">1</span></div>
    {members.map((skill, index) => {
      const { x, y } = orbitPoint(index, members.length, elapsed.current)
      const selected = active === skill
      return <button key={skill.name} type="button" ref={node => { nodes.current[index] = node }}
        onPointerEnter={e => { if (e.pointerType === 'mouse') hovered.current = true }}
        onPointerLeave={() => { hovered.current = false }}
        onClick={() => select(skill)} aria-label={skill.name} aria-pressed={selected}
        style={{ left: `${x}%`, top: `${y}%`, '--skill': skill.color } as CSSProperties}
        className={`group absolute grid size-11 -translate-1/2 cursor-pointer place-items-center rounded-full border bg-[rgba(27,32,35,.68)] text-[var(--skill)] backdrop-blur-xl hover:z-20 hover:border-[var(--skill)] hover:bg-[#2d2144] focus-visible:z-20 ${selected ? 'z-[2] border-[var(--skill)] shadow-[0_0_16px_var(--skill)]' : 'border-[#5a4776]'}`}>
        <Badge skill={skill}/>
        <span aria-hidden="true" className="pointer-events-none absolute top-full mt-1 hidden w-max max-w-28 rounded bg-[#171021] px-2 py-1 text-xs text-[#eee5f8] group-hover:block group-focus-visible:block">{skill.name}</span>
      </button>
    })}
  </div>
}

export default function SkillsGalaxy() {
  const [group, setGroup] = useState<SkillGroup | 'All'>('All')
  const [active, setActive] = useState(skills[0])
  const [playing, setPlaying] = useState(true)
  const [compact, setCompact] = useState(() => matchMedia('(max-width: 599px)').matches)
  useEffect(() => {
    const query = matchMedia('(max-width: 599px)')
    const sync = () => setCompact(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])
  const list = group === 'All' ? skills : skills.filter(skill => skill.group === group)
  const defaults = compact ? featured.filter(skill => ['Python', 'Apache Kafka', 'Apache Airflow', 'dbt', 'Snowflake', 'Docker', 'Power BI'].includes(skill.name)) : featured
  const inOrbit = group === 'All' ? (defaults.includes(active) ? defaults : [...defaults.slice(0, -1), active]) : list

  return <section id="skills" aria-labelledby="skills-heading" className="mx-auto w-full max-w-[1376px] scroll-mt-32 px-5 pb-13 sm:px-9 lg:px-14">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className={`${mono} flex items-center gap-2 text-[#c6a5ff]`}><span className="h-px w-6 bg-[#ad83ef]"/> 03 / Technical toolkit</p>
        <h2 id="skills-heading" className="mt-2 font-display text-4xl font-bold tracking-[-.045em] sm:text-[44px]">Skills Galaxy</h2>
        <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-[#bfb5d0] sm:text-base">Explore the data and analytics engineering stack. Select an orbiting tool or find it in the index below.</p>
      </div>
      <button type="button" onClick={() => setPlaying(v => !v)} className="hidden min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#49395f] bg-[#181122] px-3 text-sm text-[#e5d6f9] hover:border-[#af8bea] [@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:inline-flex">
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">{playing ? <path d="M6 3v10m4-10v10"/> : <path d="m6 3 6 5-6 5Z"/>}</svg>{playing ? 'Pause orbit' : 'Resume orbit'}
      </button>
    </div>
    <div data-reveal className="rounded-2xl border border-[#332747] bg-[linear-gradient(145deg,#171122,#100d1b)] p-3 sm:p-4">
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(300px,.47fr)]">
        <Orbit members={inOrbit} active={active} select={setActive} playing={playing}/>
        <div className="flex min-w-0 flex-col gap-4 rounded-xl border border-[#3c2e55] bg-[rgba(27,32,35,.52)] p-4 sm:p-5 backdrop-blur-xl">
          <div aria-live="polite" className="min-h-43 rounded-lg border border-[#433157] bg-[rgba(37,45,48,.62)] p-4 backdrop-blur-xl">
            <p className={`${mono} text-[#cdb3f4]`}>{active.group} / Selected tool</p>
            <div className="mt-3 flex items-center gap-3"><Badge key={active.name} skill={active} large/><h3 className="font-display text-2xl leading-tight font-bold">{active.name}</h3></div>
            <p className="mt-3 text-sm leading-relaxed text-[#d0c4df]">{active.use}</p><p className="mt-2 font-mono text-xs text-[#bda7d8]">Self-assessed level: {active.level}</p>
          </div>
          <div>
            <p id="galaxy-filter" className="mb-2 font-mono text-xs tracking-widest text-[#cdb3f4] uppercase">Filter by specialty</p>
            <div role="group" aria-labelledby="galaxy-filter" className="flex flex-wrap gap-2">
              {(['All', ...skillGroups] as const).map(item => <button key={item} type="button" aria-pressed={group === item}
                onClick={() => {
                  setGroup(item)
                  if (item !== 'All' && active.group !== item) setActive(skills.find(skill => skill.group === item) ?? skills[0])
                }} className={`min-h-11 cursor-pointer rounded-lg border px-3 text-sm transition ${group === item ? 'border-[#a47ae5] bg-[#392557] text-[#f1e6ff]' : 'border-[#453653] bg-[#1d1529] text-[#d4c8e2] hover:border-[#a47ae5]'}`}>{item}</button>)}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 rounded-xl border border-[#332747] bg-[rgba(20,25,28,.54)] p-4 sm:p-5 backdrop-blur-xl">
        <div className="mb-3 flex items-center justify-between gap-2"><h3 className={`${mono} text-[#d4baf6]`}>Tool index</h3><span className="font-mono text-xs text-[#c2b1d7]" aria-live="polite">{list.length} tools</span></div>
        <ul className="flex flex-wrap gap-2">
          {list.map(skill => <li key={skill.name} className="max-w-full">
            <button type="button" onClick={() => setActive(skill)} aria-pressed={skill === active}
              className={`inline-flex min-h-11 max-w-full cursor-pointer items-center gap-2 rounded-lg border px-3 text-left text-sm transition ${skill === active ? 'border-[#a47ae5] bg-[#372653] text-[#f5ebff]' : 'border-[#392e49] bg-[#191323] text-[#d9cce9] hover:border-[#8c6ab7]'}`}><Badge skill={skill}/>{skill.name}</button>
          </li>)}
        </ul>
      </div>
    </div>
  </section>
}