import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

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
  const example = book.match(/<Subheading>Repeated initialization<\/Subheading>[\s\S]*?<CodeBlock>\{`([\s\S]*?)`\}/)
  assert.ok(example)
  const result = JSON.parse(await compiler.azInterpret(example[1]))
  assert.ok(result.success, result.errors)
  assert.equal(result.output.trim(), '4\n5\na')
  const legacy = JSON.parse(await compiler.azInterpret(example[1].replace('.[5; count]', '.(5) * count')))
  assert.equal(legacy.success, false)
})
