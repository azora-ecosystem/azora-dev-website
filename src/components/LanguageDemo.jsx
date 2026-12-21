import { useEffect, useRef, useState } from 'react'
import { EditorView, keymap, lineNumbers, highlightActiveLine } from '@codemirror/view'
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands'
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { tags } from '@lezer/highlight'
import { FileCode2, Play, RotateCcw, Square, Terminal } from 'lucide-react'
import { azoraLanguage } from '../../playground/src/codemirror/azora-language.js'
import { samples } from '../samples.js'
import { Tool } from './Workbench.jsx'

const colors = HighlightStyle.define([
  { tag: tags.keyword, color: '#df8ff0' },
  { tag: tags.typeName, color: '#76cfc4' },
  { tag: tags.function(tags.variableName), color: '#80b4ff' },
  { tag: tags.string, color: '#a7d69c' },
  { tag: tags.number, color: '#f1bb8c' },
  { tag: tags.comment, color: '#949eab' },
])

export default function LanguageDemo() {
  const [file, setFile] = useState('world')
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState(null)
  const sources = useRef({ world: samples.world.source, hello: samples.hello.source })
  const container = useRef(null)
  const editor = useRef(null)
  const job = useRef(null)

  function cancel() {
    clearTimeout(job.current?.timer)
    job.current?.worker.terminate()
    job.current = null
  }

  function finish(response) {
    cancel()
    setRunning(false)
    setResult(response)
  }

  function run() {
    if (job.current) return
    const failed = () => finish({ success: false, text: 'Interpreter unavailable. Try again or open Playground.' })
    try {
      const worker = new Worker('/playground/wasm/0.1-dev/snippet-worker.js')
      job.current = {
        worker,
        timer: setTimeout(() => finish({ success: false, text: 'Stopped after 12 seconds.' }), 12000),
      }
      setRunning(true)
      worker.onmessage = event => finish(event.data)
      worker.onerror = failed
      worker.postMessage(editor.current.state.doc.toString())
    } catch { failed() }
  }

  useEffect(() => {
    const source = sources.current[file]
    const view = new EditorView({
      parent: container.current,
      doc: source,
      extensions: [
        lineNumbers(), history(), highlightActiveLine(), EditorView.lineWrapping,
        azoraLanguage(source), syntaxHighlighting(colors),
        EditorView.contentAttributes.of({ 'aria-label': 'Azora source code', spellcheck: 'false' }),
        keymap.of([{ key: 'Mod-Enter', run: () => { run(); return true } }, ...defaultKeymap, ...historyKeymap]),
        EditorView.updateListener.of(update => {
          if (update.docChanged) {
            sources.current[file] = update.state.doc.toString()
            finish(null)
          }
        }),
      ],
    })
    editor.current = view
    return () => { cancel(); view.destroy() }
  }, [file])

  function reset() {
    const view = editor.current
    finish(null)
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: samples[file].source } })
  }

  return (
    <section className="bench-window language-demo" aria-label="Interactive Azora interpreter">
      <div className="bench-tabs">
        <span className="az-mark" />
        {Object.keys(sources.current).map(id => (
          <button key={id} aria-pressed={file === id} onClick={() => { finish(null); setFile(id) }}>
            <FileCode2 />{samples[id].file}
          </button>
        ))}
        <Tool label="Reset file" icon={RotateCcw} onClick={reset} />
        {running
          ? <button className="demo-run" onClick={() => finish({ text: 'Stopped.' })}><Square />Stop</button>
          : <button className="demo-run" onClick={run}><Play />Run</button>}
      </div>
      <div className="demo-code" ref={container} />
      <div className="demo-output">
        <span><Terminal /> Console</span>
        <pre role="status" className={result?.success === false ? 'demo-error' : ''}>
          {running ? 'Running…' : result?.text ?? 'Edit the code and press Run.'}
        </pre>
      </div>
    </section>
  )
}
