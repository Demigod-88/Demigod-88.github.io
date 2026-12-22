import type { CSSProperties } from 'react'
import type { Project } from './projects'

type Point = [number, number]
const shapes: Record<Project['art'], Point[][]> = {
  rig: [
    [[22, 98], [37, 16], [51, 98], [22, 98], [46, 75], [28, 68], [43, 53], [32, 46], [40, 32], [35, 28]],
    [[27, 75], [47, 75]], [[30, 57], [44, 57]], [[33, 40], [41, 40]], [[37, 16], [37, 6]],
    [[7, 98], [110, 98], [110, 106], [7, 106], [7, 98]], [[15, 106], [15, 122]], [[102, 106], [102, 122]],
    [[64, 98], [64, 77], [99, 77], [99, 98]], [[69, 83], [93, 83]], [[70, 90], [95, 90]],
    [[72, 77], [72, 58], [99, 40], [104, 45], [82, 65], [82, 77]], [[102, 45], [102, 66], [108, 66], [108, 71]],
    [[5, 124], [114, 124]],
  ],
  mesh: [
    [[60, 10], [18, 36], [60, 62], [102, 36], [60, 10]],
    [[18, 36], [18, 88], [60, 114], [102, 88], [102, 36]],
    [[60, 62], [60, 114]], [[18, 36], [60, 10]], [[102, 36], [60, 10]],
    [[18, 62], [60, 88], [102, 62]], [[18, 88], [60, 62], [102, 88]],
    [[39, 23], [39, 101]], [[81, 23], [81, 101]],
  ],
  wave: [
    [[8, 31], [22, 22], [36, 31], [50, 40], [64, 31], [78, 22], [92, 31], [106, 40]],
    [[8, 52], [22, 43], [36, 52], [50, 61], [64, 52], [78, 43], [92, 52], [106, 61]],
    [[8, 73], [22, 64], [36, 73], [50, 82], [64, 73], [78, 64], [92, 73], [106, 82]],
    [[8, 94], [22, 85], [36, 94], [50, 103], [64, 94], [78, 85], [92, 94], [106, 103]],
    [[8, 31], [8, 94]], [[106, 40], [106, 82]],
  ],
  cart: [
    [[8, 28], [23, 28], [42, 86], [95, 86]], [[26, 38], [113, 38], [99, 73], [37, 73]],
    [[34, 52], [107, 52]], [[38, 63], [103, 63]], [[49, 39], [55, 73]], [[69, 39], [70, 73]], [[90, 39], [85, 73]],
    [[44, 91], [50, 91], [55, 96], [55, 102], [50, 107], [44, 107], [39, 102], [39, 96], [44, 91]],
    [[86, 91], [92, 91], [97, 96], [97, 102], [92, 107], [86, 107], [81, 102], [81, 96], [86, 91]],
    [[65, 13], [65, 29]], [[57, 21], [73, 21]],
  ],
  cube: [
    [[60, 12], [108, 37], [108, 93], [60, 119], [12, 93], [12, 37], [60, 12]],
    [[12, 37], [60, 64], [108, 37]], [[60, 64], [60, 119]], [[12, 55], [60, 82], [108, 55]], [[12, 74], [60, 101], [108, 74]],
    [[36, 24], [84, 50], [84, 106]], [[84, 24], [36, 50], [36, 106]],
  ],
  signal: [
    [[10, 22], [110, 22], [110, 103], [10, 103], [10, 22]], [[17, 66], [35, 66], [46, 42], [57, 84], [69, 53], [82, 67], [102, 67]],
    [[22, 33], [35, 33]], [[89, 91], [99, 91]],
  ],
}

function sample(lines: Point[][]) {
  const dots: Point[] = []
  for (const line of lines) {
    for (let i = 1; i < line.length; i++) {
      const [x, y] = line[i - 1], [u, v] = line[i]
      const count = Math.max(1, Math.round(Math.hypot(u - x, v - y) / 3.4))
      for (let j = 0; j < count; j++) dots.push([x + (u - x) * j / count, y + (v - y) * j / count])
    }
  }
  return dots
}

const particles = Object.fromEntries(Object.entries(shapes).map(([key, lines]) => [key, sample(lines)]))

export function ParticleArt({ art, animate = false }: { art: Project['art']; animate?: boolean }) {
  return <svg viewBox="0 0 120 132" fill="none" className="h-full w-full overflow-visible" aria-hidden="true">
    {particles[art].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 7 === 0 ? 1.12 : .77}
      fill="currentColor" opacity={.46 + (i * 7 % 13) / 24}
      className={animate ? 'animate-[assemble_1.15s_cubic-bezier(.16,1,.3,1)_both]' : undefined}
      style={animate ? { '--dx': `${(i * 73 % 230) - 115 - x * .2}px`, '--dy': `${(i * 47 % 190) - 95}px`, animationDelay: `${(i % 15) * 16}ms` } as CSSProperties : undefined} />)}
  </svg>
}

const rings = Array.from({ length: 9 }, (_, i) => {
  const t = i / 8
  return { x: 254 + t * 252, y: 177 - t * 9, rx: 34 - t * 12, ry: 92 - t * 41 }
})
const docs = [{ x: 42, y: 128, scale: .92 }, { x: 105, y: 93, scale: 1.12 }, { x: 100, y: 217, scale: .73 }, { x: 166, y: 144, scale: .79 }]
const rows = Array.from({length: 180}, (_, i) => {
  const x = i % 18
  const y = Math.floor(i / 18)
  return [50 + x * 26 + (10 - y) * 12, 207 + y * 15]
})
const chartLine: Point[] = [[15, 88], [31, 76], [45, 81], [61, 59], [77, 64], [92, 48], [104, 57], [126, 34]]
const chartPath = chartLine.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')
const chartDots = sample([chartLine])
const inputDots = sample([[[0, 0], [33, 0], [44, 11], [44, 57], [0, 57], [0, 0]], ...[14, 24, 34, 44].map(y => [[7, y], [35 - y % 8, y]] as Point[])])
const morphDots = inputDots.map(([x, y], i) => {
  const [endX, endY] = chartDots[(i * 19) % chartDots.length]
  const drift = (i * 31 % 69) - 34
  return {
    '--start': `${140 + x}px ${142 + y - x * .18}px`,
    '--entry': `${224 + x * .45}px ${164 + (y - 30) * .49}px`,
    '--middle': `${314 + (i * 47 % 128)}px ${173 + drift}px`,
    '--exit': `${502 + (i * 11 % 37)}px ${169 + drift * .55}px`,
    '--end': `${550 + endX}px ${101 + endY + endX * .1584}px`,
  } as CSSProperties
})

export function PipelineArt({ playing }: { playing: boolean }) {
  const playState = { animationPlayState: playing ? 'running' : 'paused' } as const
  return <svg viewBox="0 0 720 387" role="img" aria-label="Scattered data records move through a processing pipeline and emerge as an analytics dashboard." className="h-full w-full">
    <defs>
      <linearGradient id="channel" x1="0%" x2="100%" y1="0%" y2="0%"><stop stopColor="#9A641D" stopOpacity=".32"/><stop offset=".52" stopColor="#E6AD55" stopOpacity=".17"/><stop offset="1" stopColor="#9CCBD6" stopOpacity=".13"/></linearGradient>
      <linearGradient id="edges"><stop stopColor="#E6AD55"/><stop offset=".68" stopColor="#B77B2D"/><stop offset="1" stopColor="#9CCBD6"/></linearGradient>
      <linearGradient id="document" x2="1" y2="1"><stop stopColor="#34302A"/><stop offset="1" stopColor="#171A1B"/></linearGradient>
      <linearGradient id="screen" x2="1" y2="1"><stop stopColor="#26383B"/><stop offset="1" stopColor="#171A1B"/></linearGradient>
      <linearGradient id="chart" x2="0" y2="1"><stop stopColor="#E6AD55" stopOpacity=".28"/><stop offset="1" stopColor="#E6AD55" stopOpacity="0"/></linearGradient>
      <radialGradient id="aura"><stop stopColor="#8B5A1A" stopOpacity=".32"/><stop offset="1" stopColor="#8B5A1A" stopOpacity="0"/></radialGradient>
      <radialGradient id="outAura"><stop stopColor="#9CCBD6" stopOpacity=".20"/><stop offset="1" stopColor="#9CCBD6" stopOpacity="0"/></radialGradient>
      <pattern id="dotgrid" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#E6AD55"/></pattern>
      <filter id="neon" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <ellipse cx="323" cy="189" rx="235" ry="171" fill="url(#aura)"/>
    <ellipse cx="567" cy="186" rx="150" ry="127" fill="url(#outAura)"/>
    {rows.map(([x,y],i) => <circle key={i} cx={x} cy={y} r={i % 7 === 0 ? 1.3 : .7} fill={i % 6 ? '#A66B18' : '#9CCBD6'} opacity={(1 - (y - 207) / 155) * (i % 7 === 0 ? .48 : .24)}/>)}
    <g fill="none" stroke="#A66B18" strokeWidth=".7" opacity=".35">
      <path d="M26 202H612 M54 170H638 M78 139H604" strokeDasharray="2 8"/>
      <path d="M56 299H652 M114 326H575" opacity=".28"/>
    </g>
    <path d="M254 85 L506 117 A22 51 0 0 1 506 219 L254 269 A34 92 0 0 0 254 85Z" fill="url(#channel)"/>
    {[-1, -.77, -.46, 0, .46, .77, 1].map((s, i) => <path key={s} d={`M${254 + Math.sqrt(1-s*s)*34} ${177 + s*92} L${506 + Math.sqrt(1-s*s)*22} ${168 + s*51}`} stroke="url(#edges)" opacity={i === 0 || i === 6 ? '.62' : '.3'} strokeWidth={i === 0 || i === 6 ? '1.2' : '.65'} strokeDasharray={i === 3 ? '3 5' : undefined}/>)}
    {rings.map(({ x, y, rx, ry }, i) => <g key={x}>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={i > 6 ? '#9CCBD6' : '#E6AD55'} strokeWidth={i === 0 || i === 8 ? 1.65 : .85} opacity={i === 0 || i === 8 ? .9 : .43} filter={i === 0 || i === 8 ? 'url(#neon)' : undefined}/>
      {i === 0 && <ellipse cx={x-7} cy={y} rx={rx+5} ry={ry+7} fill="none" stroke="#E6AD55" opacity=".38" strokeDasharray="2 4"/>}
    </g>)}
    <g className="animate-[matrix-in_1.6s_ease-out_both]">
      {docs.map(({x, y, scale}, i) => <g key={x+y} transform={`translate(${x} ${y}) scale(${scale}) skewY(-12)`}>
        <path d="M0 0H39L52 13V68H0Z" fill="url(#document)" stroke="#B77B2D" strokeWidth=".9"/>
        <path d="M39 0V13H52" fill="none" stroke="#E6AD55" strokeWidth=".8"/>
        <path d="M8 12H30V19H8Z M8 28H43V33H8Z M8 38H38V43H8Z M8 48H43V53H8Z M8 58H29V63H8Z" fill="url(#dotgrid)" opacity={i === 1 ? 1 : .73}/>
      </g>)}
    </g>
    {Array.from({ length: 72 }, (_, i) => {
      const x = 132 + (i * 71 % 434)
      const y = 175 + ((i * 47 % 101) - 50) * (x < 230 ? 1.55 : .69)
      return <circle key={i} cx={x} cy={y} r={i % 9 === 0 ? 1.7 : .88} fill={x > 475 ? '#9CCBD6' : '#E6AD55'}
        opacity={.12 + i % 7 / 22} filter={i % 9 === 0 ? 'url(#neon)' : undefined}/>
    })}
    <g className="motion-safe:animate-[feed-sheet_7.2s_linear_infinite]" style={playState}>
      <path d="M0 0H33L44 11V57H0Z" fill="url(#document)" stroke="#E6AD55"/>
      <path d="M33 0V11H44" fill="none" stroke="#E6AD55"/>
      <path d="M7 13H29V18H7Z M7 23H38V28H7Z M7 33H34V38H7Z M7 43H36V48H7Z" fill="url(#dotgrid)"/>
    </g>
    <g transform="translate(550 101) skewY(9)">
      <rect x="-6" y="8" width="148" height="125" rx="7" fill="#9CCBD6" opacity=".09"/>
      <rect width="145" height="123" rx="6" fill="url(#screen)" stroke="#9CCBD6" strokeOpacity=".76"/>
      <path d="M0 20H145" stroke="#9CCBD6" strokeOpacity=".32"/>
      <circle cx="10" cy="10" r="2" fill="#9CCBD6"/><circle cx="17" cy="10" r="1.7" fill="#536F75"/><circle cx="24" cy="10" r="1.7" fill="#536F75"/>
      <path d="M100 10H134" stroke="#536F75" strokeDasharray="3 3"/>
      <path d="M13 41H133 M13 55H133 M13 69H133 M13 83H133 M13 97H133 M15 36V97" stroke="#536F75" strokeOpacity=".2" strokeWidth=".7"/>
      <path d={chartPath} fill="none" stroke="#E6AD55" strokeOpacity=".2" strokeWidth="1" strokeDasharray="2 4"/>
      <g className="motion-safe:animate-[resolve-chart_7.2s_linear_infinite]" style={playState}>
        <path d={`${chartPath}V97H15Z`} fill="url(#chart)"/>
        <path d={chartPath} fill="none" stroke="#E6AD55" strokeWidth="1.6" filter="url(#neon)"/>
        {[[31,76],[61,59],[92,48],[126,34]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="2.1" fill="#F4D9A8"/>)}
      </g>
      <path d="M14 109H47 M57 109H77 M91 109H131" stroke="#9CCBD6" strokeOpacity=".52" strokeDasharray="4 3"/>
    </g>
    <g className="motion-reduce:hidden">
      {morphDots.map((point, i) => <circle key={i} r={i % 8 === 0 ? 2 : 1.14} fill="#F1D2A0"
        className="animate-[morph-data_7.2s_linear_infinite]"
        style={{ ...point, ...playState, animationDelay: `${(i % 9) * 26}ms`, opacity: 0 }} />)}
    </g>
    <g fontFamily="monospace" fontSize="14" letterSpacing="1.2" className="hidden lg:block">
      <path d="M108 297v19 M340 267v49 M608 265v51" stroke="#9A7B4E" strokeDasharray="2 4"/>
      <text x="108" y="338" textAnchor="middle" fill="#E6AD55">01 / RAW DATA</text>
      <text x="340" y="338" textAnchor="middle" fill="#E6AD55">02 / PROCESS</text>
      <text x="608" y="338" textAnchor="middle" fill="#9CCBD6">03 / INSIGHTS</text>
    </g>
  </svg>
}