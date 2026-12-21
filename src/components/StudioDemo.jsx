import { useState } from 'react'
import { Check, Grid3X3, House, RadioTower, RotateCcw, Sailboat } from 'lucide-react'
import { Tool } from './Workbench.jsx'

function Lighthouse() {
  return <>
    <path d="M-21 0l47-13 30 7-35 10z" fill="#184446" opacity=".42" />
    <path d="M-23 -4l23-8 23 8v7L0 11l-23-8Z" fill="#526177" />
    <path d="M-19 0l7-80h24l7 80L0 7Z" fill="#fff6de" />
    <path d="M-17-20l1.5-18L0-33l15.5-5L17-20 0-14ZM-14-55l1.5-17L0-68l12.5-4L14-55 0-51Z" fill="currentColor" />
    <path d="M0-80h12L19 0 0 7Z" fill="#223467" opacity=".36" />
    <path d="M-11 3v-14l7 2V6ZM6-45l4-1v6l-4 1Z" fill="#243248" />
    <path d="M-21-85L0-92l21 7v6L0-72l-21-7Z" fill="#2c3c5a" />
    <path d="M-12-102H12V-85L0-81l-12-4Z" fill="#ffe89a" stroke="#394864" strokeWidth="2" />
    <path d="M0-102v20M-6-102v18M6-102v18M0-125v15" stroke="#394864" strokeWidth="2" />
    <path d="M-17-102L0-117l17 15L0-97Z" fill="currentColor" />
    <path d="M0-117l17 15L0-97Z" fill="#102142" opacity=".4" />
    <circle cy="-125" r="2" fill="#ffd675" />
  </>
}

function Cottage() {
  return <>
    <path d="M0 10l52-18-20-10-52 16Z" fill="#184446" opacity=".42" />
    <path d="M-24-20l24-10 21 9v20L0 9l-24-10Z" fill="#fbe8c7" />
    <path d="M0-12l10-20 11 11v20L0 9Z" fill="#afaeb2" />
    <path d="M-28-20l14-20 26 10L0-9Z" fill="currentColor" />
    <path d="M12-30l14 11-5 2-10-8-11 16Z" fill="#773d48" />
    <path d="M7 6v-14l7-3v14ZM-18-12l7 3v7l-7-3Z" fill="#35475c" />
  </>
}

function Boat() {
  return <>
    <path d="M-29 5L0-56 29 5Z" fill="transparent" />
    <path d="M-26-8L13-5l14-6-10 12-29 1Z" fill="currentColor" />
    <path d="M-26-8L10-13l17 2-14 6Z" fill="#c6d6df" />
    <path d="M0-9v-42" stroke="#233f69" strokeWidth="2" />
    <path d="M-3-47l-18 35h18Z" fill="#fff7df" />
    <path d="M3-40l17 27H3Z" fill="#d2e8fc" />
    <path d="M-26 4h26m6-1h12" stroke="#8fdff4" strokeWidth="2" />
  </>
}

const items = [
  { name: 'Lighthouse', icon: RadioTower, shape: Lighthouse, x: 206, y: 145, tint: 0 },
  { name: 'Cottage', icon: House, shape: Cottage, x: 145, y: 167, tint: 1 },
  { name: 'Sailboat', icon: Sailboat, shape: Boat, x: 286, y: 204, tint: 2 },
]
const colors = [['Coral', '#fa6859'], ['Gold', '#ffc350'], ['Blue', '#5088ff'], ['Violet', '#ce66ef']]
const defaults = items.map(({ tint }) => ({ tint, offset: 0, scale: 100 }))

function Island() {
  return <>
    <path fill="#164780" d="M10 166l190-83 190 83v17l-190 85-190-85Z" />
    <path fill="#2166ab" d="M10 166l190 85v17L10 183Z" />
    <path fill="#359be3" d="M10 166l190-83 190 83-190 85Z" />
    <path fill="#46bde4" d="M45 166l115-52 65-10 87 27 26 34-103 52-87-6Z" />
    <path fill="none" stroke="#bceeff" strokeWidth="2" d="M91 175l53 24 30 3m50 7 28-14M55 170l16 7m95 52 12 5m43-9 10-4m90-42 12-5m-38-31 16 6" />
    <path fill="#edc184" d="M75 162l97-44 68-7 58 26 7 26-87 42-71-9Z" />
    <path fill="#ffe1a3" d="M75 158l97-44 68-7 58 26 7 26-87 41-71-9Z" />
    <path fill="#49647b" d="M101 141l78-30 98 15v31l-56 26-75-7-45-21Z" />
    <path fill="#7891a1" d="M101 141l46 14 74 9v19l-75-7-45-21Z" />
    <path fill="#60768a" d="M180 156l17 3 6 22-25-2ZM115 144l15 5-5 17-11-5Z" />
    <path fill="#3ba77f" d="M98 134l78-38 61 2 43 23v12l-60 35-77-10-45-17Z" />
    <path fill="#74d293" d="M98 134l78-38 61 2 43 23-60 40-77-10Z" />
    <path fill="#e2d490" d="M202 140l15 2-31 15-8-2Z" />
    {[[138,130,.81],[162,125,1.2],[119,139,.65],[256,135,.95],[241,145,.65]].map(([x,y,s]) =>
      <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
        <path stroke="#624443" strokeWidth="4" d="M0 0v-12" />
        <path fill="#187265" d="M-14-8L0-40 14-8 0-4Z" />
        <path fill="#25a17b" d="M-11-22L0-49 11-22 0-18Z" />
        <path fill="#154e5b" opacity=".48" d="M0-49l11 27-4 1 7 13L0-4Z" />
      </g>
    )}
  </>
}

export default function StudioDemo() {
  const [selected, select] = useState(0)
  const [objects, setObjects] = useState(defaults)
  const [grid, setGrid] = useState(true)
  const current = objects[selected]
  const update = changes => setObjects(objects.map((item, i) => i === selected ? { ...item, ...changes } : item))

  return (
    <section className="bench-window studio-demo" aria-label="Interactive Studio preview">
      <div className="bench-tabs">
        <span className="az-mark" />Island · Scene preview
        <Tool label="Toggle grid" icon={Grid3X3} aria-pressed={grid} onClick={() => setGrid(!grid)} />
        <Tool label="Reset scene" icon={RotateCcw} onClick={() => { setObjects(defaults); select(0); setGrid(true) }} />
      </div>
      <div className="studio-body">
        <div className="studio-view">
          <svg viewBox="0 0 400 280" aria-label="Island scene with lighthouse, cottage and sailboat" role="img">
            {grid && <g stroke="#364050" strokeWidth=".8" aria-hidden="true">
              {Array.from({ length: 19 }, (_, i) => {
                const y = 22 * i - 95
                return <path key={i} d={`M0 ${y}l400 178 M400 ${y}l-400 178`} />
              })}
            </g>}
            <Island />
            {items.map(({ name, shape: Shape, x, y }, i) => {
              const { tint, scale, offset } = objects[i]
              return <g key={name} transform={`translate(${x + offset} ${y}) scale(${scale / 100})`}
                color={colors[tint][1]} cursor="pointer" onClick={() => select(i)}>
                <title>{name}</title>
                {selected === i && <ellipse rx="32" ry="13" fill="#d14eea38" stroke="#fff" strokeWidth="1.5" strokeDasharray="4 2" />}
                <Shape />
              </g>
            })}
          </svg>
        </div>
        <div className="studio-panel">
          <strong>Scene</strong>
          <div className="studio-layers">
            {items.map(({ name, icon: Icon }, i) => <button key={name} aria-pressed={i === selected} onClick={() => select(i)}><Icon />{name}</button>)}
          </div>
          <strong>Inspector</strong>
          <label>Position X <output>{current.offset}</output>
            <input type="range" min="-22" max="22" value={current.offset} onChange={e => update({ offset: +e.target.value })} />
          </label>
          <label>Scale <output>{current.scale}%</output>
            <input type="range" min="60" max={selected === 0 ? 110 : 135} value={current.scale} onChange={e => update({ scale: +e.target.value })} />
          </label>
          <div className="studio-colors">
            {colors.map(([name, color], i) => <button key={name} aria-label={name} aria-pressed={i === current.tint}
              style={{ background: color }} onClick={() => update({ tint: i })}>{i === current.tint && <Check />}</button>)}
          </div>
        </div>
      </div>
    </section>
  )
}
