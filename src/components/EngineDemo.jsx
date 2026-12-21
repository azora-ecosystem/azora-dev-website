import { useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Grid3X3, Maximize2, X } from 'lucide-react'
import { Tool } from './Workbench.jsx'

const points = [
  ['Parasol', 25, 50, 'Meshes and materials', 'meshes-materials-queues'],
  ['Sea', 60, 33, 'Shaders and backends', 'shaders-backends'],
  ['Lounger', 80, 56, 'Entities and components', 'entities-storage'],
  ['Shore', 51, 74, 'Cameras and transforms', 'cameras-transforms-math'],
]

export default function EngineDemo() {
  const [selected, setSelected] = useState(0)
  const [grid, setGrid] = useState(false)
  const [inspect, setInspect] = useState(true)
  const modal = useRef(null)
  const [name, , , chapter, slug] = points[selected]
  const image = <img className="bench-photo" src="/assets/azora-beach.png" alt="Beach scene rendered by Azora Engine" width="956" height="536" fetchPriority="high" />
  return (
    <section className="bench-window engine-demo" aria-label="Black Sea scene explorer">
      <div className="bench-tabs">
        <span className="az-mark" />
        <button aria-pressed={inspect} onClick={() => setInspect(true)}>Explore</button>
        <button aria-pressed={!inspect} onClick={() => setInspect(false)}>Game view</button>
        <Tool label="Composition grid" icon={Grid3X3} aria-pressed={grid} onClick={() => setGrid(!grid)} />
        <Tool label="Expand beach view" icon={Maximize2} onClick={() => modal.current.showModal()} />
      </div>
      <div className="bench-view">
        {image}
        {grid && <div className="bench-grid" />}
        {inspect && points.map(([label, x, y], i) => (
          <button key={label} className="scene-spot" aria-label={label} aria-pressed={selected === i}
            style={{ left: x + '%', top: y + '%' }} onClick={() => setSelected(i)}>
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div className="scene-caption">
        {inspect ? <>
          <Tool label="Previous object" icon={ChevronLeft} onClick={() => setSelected((selected + points.length - 1) % points.length)} />
          <strong aria-live="polite">{name}</strong>
          <Tool label="Next object" icon={ChevronRight} onClick={() => setSelected((selected + 1) % points.length)} />
          <a href={'/engine-book#' + slug}>{chapter}<ArrowRight /></a>
        </> : <span>Black Sea · Azora Engine</span>}
      </div>
      <dialog className="bench-dialog" aria-label="Black Sea" ref={modal} onClick={e => {
        if (e.target === modal.current) modal.current.close()
      }}>
        <div><img className="engine-logo" src="/assets/azora-engine-logo.png" alt="Azora Engine" /> Black Sea<Tool icon={X} label="Close beach view" onClick={() => modal.current.close()} /></div>
        {image}
      </dialog>
    </section>
  )
}
