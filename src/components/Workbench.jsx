import { useEffect, useRef, useState } from 'react'
import {
  Armchair, ArrowUpRight, Box, Check, ChevronDown, ChevronRight, CloudSun, Copy, FileCode2,
  Grid3X3, Layers3, Maximize2, Mountain, Pause, Play, RotateCcw, Square, Umbrella, Waves, X,
} from 'lucide-react'
import { samples } from '../samples.js'
import './workbench.css'

export function Tool({ label, icon: Icon, ...props }) {
  return <button type="button" className="bench-tool" title={label} aria-label={label} {...props}><Icon /></button>
}

function WindowTitle({ name, path }) {
  return (
    <a className="bench-title" href={path} title={'Explore Azora ' + name}>
      <span className="az-mark" />Azora {name}<ArrowUpRight />
    </a>
  )
}

function Syntax({ source }) {
  const pattern = /("[^"]*"|\b(?:module|import|pack|impl|func|var|fin|self|Player|Double|main|move|println)\b)/g
  return (
    <pre className="bench-code"><code>{source.split('\n').map((line, i) => (
      <span key={i}>{line.split(pattern).map((token, index) => {
        if (index % 2 === 0) return token
        const style = token.startsWith('"') ? 'literal' : /^[A-Z]/.test(token) ? 'type'
          : ['main', 'move', 'println'].includes(token) ? 'call' : 'keyword'
        return <b key={index} className={style}>{token}</b>
      })}</span>
    ))}</code></pre>
  )
}

export function SampleEditor({ compact = false }) {
  const [sample, setSample] = useState(compact ? 'player' : 'hello')
  const [copied, setCopied] = useState(false)
  const [front, setFront] = useState(false)
  const editor = useRef(null)
  const { source } = samples[sample]

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(source)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      window.getSelection().selectAllChildren(editor.current.querySelector('code'))
    }
  }

  return (
    <section ref={editor} aria-label="Azora code samples"
      className={'bench-window bench-editor' + (compact ? ' mini-editor' : '') + (front ? ' in-front' : '')}
      onFocus={() => setFront(true)} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFront(false)
      }}>
      {compact && <WindowTitle name="Language" path="/lang" />}
      <div className="bench-tabs">
        {!compact && <span className="az-mark" />}
        {(compact ? ['player', 'world'] : ['hello', 'world']).map(id => (
          <button key={id} aria-pressed={sample === id} onClick={() => { setSample(id); setCopied(false) }}>
            <FileCode2 />{samples[id].file}
          </button>
        ))}
        <Tool label={copied ? 'Copied' : 'Copy code'} icon={copied ? Check : Copy} onClick={copy} />
        {compact && front && <Tool label="Show engine" icon={X} onClick={() => { setFront(false); document.activeElement.blur() }} />}
      </div>
      <Syntax source={source} />
      {!compact && <a className="bench-run" href={'/playground?example=' + sample}><Play />Run in Playground</a>}
    </section>
  )
}

const objects = [
  { label: 'Coast', icon: Mountain, point: [50,79], properties: [['Width', '4096'], ['Length', '4096'], ['Elevation', '620']] },
  { label: 'Black Sea', icon: Waves, point: [61,34], properties: [['Rings','12'], ['Cells','96'], ['Shore depth','40']] },
  { label: 'Parasol', icon: Umbrella, point: [25,50], properties: [['Position X','−670.45'], ['Y','2.745'], ['Z','61.8']] },
  { label: 'Lounger', icon: Armchair, point: [27,64], properties: [['Position X','−669'], ['Y','2.73'], ['Z','59.7']] },
  { label: 'Atmosphere', icon: CloudSun, point: [45,16], properties: [['Time','16:30'], ['Latitude','44.2°'], ['Longitude','28.6°']] },
]

export default function Workbench() {
  const [selected, setSelected] = useState(0)
  const [markers, setMarkers] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [grid, setGrid] = useState(false)
  const [inspect, setInspect] = useState(false)
  const [expanded, setExpanded] = useState(true)
  const modal = useRef(null)
  const object = objects[selected]

  useEffect(() => {
    if (!playing) return
    const interval = setInterval(() => setSelected(value => (value + 1) % objects.length), 2400)
    return () => clearInterval(interval)
  }, [playing])

  function choose(index) {
    setPlaying(false)
    setSelected(index)
    setMarkers(true)
  }

  function reset() {
    setPlaying(false)
    setMarkers(false)
    setGrid(false)
    setSelected(0)
    setInspect(false)
    setExpanded(true)
  }

  const photo = <img className="bench-photo" src="/assets/azora-beach.png" alt="Beach parasols and loungers on the Black Sea coast in Azora Engine" width="956" height="536" fetchPriority="high" />

  return (
    <div className="workbench">
      <SampleEditor compact />
      <section className="bench-window bench-engine" aria-label="Azora Engine preview">
        <WindowTitle name="Engine" path="/engine" />
        <div className="bench-tools">
          <Tool icon={playing ? Pause : Play} label={playing ? 'Pause scene tour' : 'Play scene tour'}
            onClick={() => { setPlaying(!playing); setMarkers(true); setExpanded(true) }} />
          <Tool icon={Square} label="Stop and reset scene" onClick={reset} />
          <button className="bench-mode" aria-pressed={markers} title="Toggle scene markers" onClick={() => {
            setPlaying(false)
            setMarkers(!markers)
          }}>{markers ? 'Scene' : 'Game'}<ChevronDown /></button>
          <Tool icon={Grid3X3} label="Toggle composition grid" aria-pressed={grid} onClick={() => setGrid(!grid)} />
          <Tool icon={Maximize2} label="Expand beach view" onClick={() => modal.current.showModal()} />
        </div>
        <div className="bench-view">
          {photo}
          {grid && <div className="bench-grid" />}
          {markers && <span role="status" className="bench-pin" style={{ left: object.point[0] + '%', top: object.point[1] + '%' }}>{object.label}</span>}
        </div>
      </section>
      <section className="bench-window bench-studio" aria-label="Azora Studio preview">
        <WindowTitle name="Studio" path="/studio" />
        <div className="bench-tabs">
          <button aria-pressed={!inspect} onClick={() => setInspect(false)}>Scene</button>
          <button aria-pressed={inspect} onClick={() => { setInspect(true); setMarkers(true) }}>Inspector</button>
        </div>
        {inspect ? <div className="bench-inspector">
          <strong>{object.label}</strong>
          {object.properties.map(([name, value]) => <div key={name}>{name}<code>{value}</code></div>)}
        </div> : <div className="bench-tree">
          <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? <ChevronDown /> : <ChevronRight />} <Box /> World
          </button>
          {expanded && objects.map(({ label, icon: Icon }, index) => (
            <button key={label} aria-pressed={selected === index} onClick={() => choose(index)}>
              <Icon />{label}
            </button>
          ))}
        </div>}
        <div className="bench-tools">
          <Tool icon={Layers3} label="Show scene hierarchy" onClick={() => { setInspect(false); setExpanded(true) }} />
          <Tool icon={RotateCcw} label="Reset preview" onClick={reset} />
        </div>
      </section>
      <dialog className="bench-dialog" aria-label="Azora Engine beach" ref={modal} onClick={event => {
        if (event.target === modal.current) modal.current.close()
      }}>
        <div>Azora Engine · Black Sea<Tool icon={X} label="Close beach view" onClick={() => modal.current.close()} /></div>
        {photo}
      </dialog>
    </div>
  )
}
