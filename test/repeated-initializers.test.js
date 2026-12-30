import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { runWasm } from '../playground/src/engine/wasmRunner.js'

// Run the actual browser bundle with a local fetch for its hashed Wasm asset.
test('the playground runs the repeated initializer example in the language book', async () => {
  const root = new URL('../public/playground/wasm/0.1-dev/', import.meta.url)
  const url = 'https://azora.dev/playground/wasm/0.1-dev/azoraLang.js'
  const context = vm.createContext({
    console, URL, WebAssembly, TextEncoder, TextDecoder, setTimeout, clearTimeout,
    importScripts() {},
    location: new URL(url),
    document: { baseURI: url },
    fetch: async (uri) => {
      const file = new URL(uri).pathname.split('/').pop()
      assert.match(file, /^[a-f0-9]+\.wasm$/)
      return new Response(readFileSync(new URL(file, root)), {
        headers: { 'Content-Type': 'application/wasm' },
      })
    },
  })
  context.self = context
  vm.runInContext(readFileSync(new URL('azoraLang.js', root), 'utf8'), context)
  const compiler = await context.compiler
  const book = readFileSync(new URL('../lang-book/src/content/0.1-dev/CurrentLanguage.jsx', import.meta.url), 'utf8')
  const section = book.split('<Subheading>1.6.1 Arrays</Subheading>')[1].split('<Subheading>1.6.2')[0]
  const sources = Array.from(section.matchAll(/<CodeBlock>\{`([\s\S]*?)`\}/g), m => m[1])
  const expected = ['4\n1\n[1, 2, 3, 4]\n[0, 7, 0, 0]', '4\n5\na']
  assert.equal(sources.length, expected.length)
  for (const [i, source] of sources.entries()) {
    const result = JSON.parse(await compiler.azInterpret(source))
    assert.ok(result.success, result.errors)
    assert.equal(result.output.trim(), expected[i])
    const compiled = JSON.parse(await compiler.azCompileWasm(source))
    assert.ok(compiled.success, compiled.errors)
    const run = await runWasm(compiled)
    assert.ok(run.success, run.errors)
    assert.equal(run.output.trim(), expected[i])
  }
  const legacy = JSON.parse(await compiler.azInterpret(sources[1].replace('.[5; count]', '.(5) * count')))
  assert.equal(legacy.success, false)
})
