import { useEffect, useState } from 'react'

const downloads = '/downloads/macos-arm64/'

export default function MacDownload() {
  const [release, setRelease] = useState(undefined)

  useEffect(() => {
    if (!import.meta.env.HAS_MAC_RELEASE) {
      setRelease(null)
      return
    }
    const controller = new AbortController()
    fetch(`${downloads}catalog.json`, { signal: controller.signal, cache: 'no-cache' })
      .then((response) => {
        if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) return null
        return response.json()
      })
      .then((catalog) => {
        const installer = catalog?.launcher
        const available = catalog?.schema === 1 &&
          catalog.distribution === 'public' &&
          catalog.platform === 'macos-arm64' &&
          /^Azora-Launcher-[A-Za-z0-9.-]+-macos-arm64\.dmg$/.test(installer?.file)
        setRelease(available ? catalog : null)
      })
      .catch(() => { if (!controller.signal.aborted) setRelease(null) })
    return () => controller.abort()
  }, [])

  const installer = release?.launcher
  return (
    <section id="download" className="site-section site-download">
      <h2>Azora Launcher for Mac</h2>
      <p>Apple silicon{release && ` · macOS ${release.minimumMacOS} or later · ${installer.label}`}</p>
      {installer ? (
        <>
          <a className="button button--primary" href={downloads + installer.file} download>Download for Mac</a>
          <ol>
            <li>Open the DMG and drag Azora Launcher into Applications.</li>
            <li>Select Install next to Azora Studio. The matching Engine is included.</li>
            <li>Launch Studio and choose a template. Projects start in <code>Documents/Azora</code>.</li>
          </ol>
          <p>Building projects requires Apple’s command-line developer tools. Custom Metal shaders also require the Metal toolchain.</p>
        </>
      ) : <p role="status">{release === null ? 'The macOS download is being prepared.' : 'Checking availability…'}</p>}
    </section>
  )
}
