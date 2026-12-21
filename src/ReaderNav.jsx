import { BookIcon, CodeIcon, DocsIcon, CommunityIcon, EcosystemIcon } from './AzIcons.jsx'
import './reader-nav.css'

const destinations = [
  ['/lang-book', 'Language Book', BookIcon],
  ['/engine-book', 'Engine Book', BookIcon],
  ['/docs', 'Standard Library', DocsIcon],
  ['/playground', 'Playground', CodeIcon],
  ['/forum', 'Forum', CommunityIcon],
]

export default function ReaderNav({ current }) {
  const links = destinations.filter(([path]) => path !== current).map(([path, label, Icon]) => (
    <a key={path} href={path}><Icon />{label}</a>
  ))
  return (
    <nav aria-label="Azora resources" className="reader-nav">
      <div className="az-topbar-links">{links}</div>
      <details>
        <summary aria-label="Other Azora resources"><EcosystemIcon /></summary>
        <div><a href="/">Azora Dev</a>{links}</div>
      </details>
    </nav>
  )
}
