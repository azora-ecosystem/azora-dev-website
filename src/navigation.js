import {
  BookOpen, BookOpenText, Box, Braces, Heart, House,
  Library, MessagesSquare, PanelsTopLeft, SquareTerminal, Tags,
} from 'lucide-react'

export const github = 'https://github.com/azora-ecosystem'

export const ecosystem = [
  { to: '/', label: 'Overview', icon: House },
  { to: '/lang', label: 'Language', icon: Braces },
  { to: '/engine', label: 'Engine', icon: Box },
  { to: '/studio', label: 'Studio', icon: PanelsTopLeft },
]
export const resources = [
  { to: '/playground', label: 'Playground', icon: SquareTerminal },
  { to: '/lang-book', label: 'Language Book', icon: BookOpen },
  { to: '/engine-book', label: 'Engine Book', icon: BookOpenText },
  { to: '/docs', label: 'Standard Library', icon: Library },
]
export const community = [
  { to: '/forum', label: 'Forum', icon: MessagesSquare },
  { to: '/tags', label: 'Tags', icon: Tags },
  { to: '/donate', label: 'Support Azora', icon: Heart },
]
export const sitePages = [...ecosystem, community[2], { to: '/roadmap', label: 'Roadmap' }, { to: '/community', label: 'Community channels' }]
