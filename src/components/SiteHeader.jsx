import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { GithubIcon } from '../AzIcons.jsx'
import { ecosystem, resources } from '../navigation.js'
import { Link } from '../router.jsx'
import './header.css'

const github = 'https://github.com/azoralabs'

export default function SiteHeader({ page }) {
  const [open, setOpen] = useState('')
  const header = useRef(null)
  const trigger = useRef(null)

  useEffect(() => {
    const dismiss = event => {
      if (event.key === 'Escape') {
        setOpen('')
        trigger.current?.focus()
      } else if (event.type === 'pointerdown' && !header.current.contains(event.target)) setOpen('')
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [])

  const toggle = name => event => {
    trigger.current = event.currentTarget
    setOpen(open === name ? '' : name)
  }
  const linkList = items => items.map(({ to, label, icon: Icon }) => (
    <a key={to} href={to} aria-current={page.to === to ? 'page' : undefined}><Icon />{label}</a>
  ))

  return (
    <header className="portal-head" ref={header} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen('')
    }} onClick={event => {
      if (event.target.closest('a')) setOpen('')
    }}>
      <div className="portal-inner">
        <Link className="portal-wordmark" to="/" aria-label="Azora home"><span className="az-mark" />Azora</Link>
        <nav className="portal-nav" aria-label="Main">
          {['Ecosystem', 'Documentation'].map((name, i) => (
            <div className="portal-group" key={name}>
              <button onClick={toggle(name)} aria-expanded={open === name}>
                {name}<ChevronDown />
              </button>
              {open === name && <div className="portal-menu">{linkList(i ? resources : ecosystem)}</div>}
            </div>
          ))}
          <Link to="/roadmap">Roadmap</Link>
          <Link to="/forum">Community</Link>
        </nav>
        <div className="portal-actions">
          <a className="portal-git" href={github}><GithubIcon /> GitHub</a>
          <a className="portal-start" href="/playground?example=hello">Get started <ArrowRight /></a>
          <button className="portal-toggle" aria-label="Toggle navigation" aria-expanded={open === 'mobile'} onClick={toggle('mobile')}>
            {open === 'mobile' ? <X /> : <Menu />}
          </button>
        </div>
        {open === 'mobile' && <nav aria-label="Mobile" className="portal-menu portal-mobile">
          {linkList(ecosystem)}{linkList(resources)}
          <Link to="/roadmap">Roadmap</Link>
          <Link to="/forum">Community forum</Link>
          <a href={github}>GitHub</a>
        </nav>}
      </div>
    </header>
  )
}
