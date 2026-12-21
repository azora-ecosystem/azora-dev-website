// The bundled browser compiler reads document.baseURI even inside a worker.
self.document = { baseURI: self.location.href }
importScripts('./azoraLang.js')

self.onmessage = async ({ data }) => {
  try {
    const compiler = await self.compiler
    const { success, output, errors } = JSON.parse(await compiler.azInterpret(data))
    const text = success ? output || 'Finished without output.' : errors || 'Could not run this program.'
    self.postMessage({ success, text: text.length > 8000 ? text.slice(0, 8000) + '…' : text })
  } catch {
    self.postMessage({ success: false, text: 'Could not start the interpreter. Please retry.' })
  }
}
