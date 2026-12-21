import { ArrowRight, ArrowUpRight, BookOpen, Check, Copy, Github, Heart, MessageCircle, MessagesSquare, Play } from 'lucide-react'
import { useState } from 'react'
import { Link } from '../router.jsx'
import { ecosystem, resources } from '../navigation.js'
import MacDownload from '../components/MacDownload.jsx'
import { hello } from '../hello.js'
import './site.css'

const github = 'https://github.com/azoralabs'
const products = {
  '/lang': {
    name: 'Azora Language',
    summary: 'Write systems code with typed errors, explicit ownership and built-in tests.',
    description: 'Define data with packs, add methods with impls and describe shared behavior with specs. Try the interpreter or inspect the LLVM IR and WebAssembly your program generates.',
    action: ['Read the Language Book', '/lang-book'],
    links: [
      ['Modules and imports', '/lang-book#v010dev-modules', 'Split a program into modules and bring in the standard library.'],
      ['Packs and methods', '/lang-book#v010dev-packs', 'Group fields and implement methods on a receiver.'],
      ['Ownership and borrowing', '/lang-book#v010dev-ownership', 'Control who can read, change or release a value.'],
      ['Error handling', '/lang-book#v010dev-errors', 'Model failures and recover from typed errors.'],
      ['Concurrency', '/lang-book#v010dev-concurrency', 'Run asynchronous work with tasks and await.'],
      ['Testing and tracing', '/lang-book#v010dev-testing', 'Write test blocks and inspect a failing assertion.'],
      ['Standard library', '/docs', 'Look up modules, signatures and examples.'],
      ['IntelliJ plugin', github + '/azora-idea-plugin', 'Set up Azora in a JetBrains IDE.'],
      ['VS Code extension', github + '/azora-vscode-plugin', 'Work on Azora files in Visual Studio Code.'],
    ],
  },
  '/engine': {
    name: 'Azora Engine',
    summary: 'Build 2D and 3D games with entities, components and systems.',
    description: 'Start with an application loop, compose a scene from entities and connect rendering, input and sound. Try a running scene in the browser with the Engine WASM target.',
    action: ['Read the Engine Book', '/engine-book'],
    links: [
      ['Installation', '/engine-book#installation', 'Prepare a local development environment.'],
      ['First application', '/engine-book#first-application', 'Set up a window and run the first frame.'],
      ['Entities and systems', '/engine-book#ecs', 'Model game state and update it with systems.'],
      ['Rendering', '/engine-book#rendering', 'Work with meshes, cameras, materials and sprites.'],
      ['Input', '/engine-book#input', 'Translate device input into game actions.'],
      ['Audio', '/engine-book#audio', 'Add sound to your scene.'],
    ],
  },
  '/studio': {
    name: 'Azora Studio',
    summary: 'Assemble scenes, edit properties and preview your game in a visual editor.',
    description: 'Studio brings the scene hierarchy, asset browser and inspector together. Use the Launcher to manage installations and open projects with their matching Engine.',
    action: ['Studio setup guide', github + '/azora-studio/tree/main/native#run-it'],
    links: [
      ['Create a project', github + '/azora-studio/tree/main/native#verify-the-project-starters', 'Choose a template and open its starting scene.'],
      ['Explore the scene', '/engine-book#entities-storage', 'See how the engine stores entities and components.'],
      ['Work with transforms', '/engine-book#cameras-transforms-math', 'Position objects and frame the scene with a camera.'],
      ['Meshes and materials', '/engine-book#meshes-materials-queues', 'Connect geometry with its visual appearance.'],
      ['Write game logic', '/lang-book', 'Use Azora to implement behavior and test it.'],
      ['Report a Studio issue', github + '/azora-studio/issues', 'Include the build, platform and steps to reproduce it.'],
    ],
  },
}

const channels = [
  ['Discord', 'https://discord.gg/aTNzf3x6', 'Chat with other Azora developers.'],
  ['GitHub', github, 'Explore the source, report bugs and contribute.'],
  ['YouTube', 'https://youtube.com/@azoralabs', 'Watch demos and tutorials.'],
  ['Instagram', 'https://www.instagram.com/azora.labs/', 'See work in progress.'],
  ['Threads', 'https://www.threads.net/@azora.labs', 'Follow project updates.'],
]
const support = [
  ['GitHub Sponsors', 'https://github.com/sponsors/azoralabs', 'Sponsor development once or monthly.'],
  ['PayPal', 'https://paypal.me/DoubleGArts', 'Make a one-time contribution.'],
  ['Buy Me a Coffee', 'https://buymeacoffee.com/azoralabs', 'Support the project directly.'],
]

function Directory({ title, links }) {
  return (
    <section className="site-section">
      <h2>{title}</h2>
      <div className="site-directory">
        {links.map(([name, href, detail]) => (
          <a href={href} key={href}>
            <strong>{name}{href.startsWith('https:') ? <ArrowUpRight /> : <ArrowRight />}</strong>
            <span>{detail}</span>
          </a>
        ))}
      </div>
    </section>
  )
}



function Example() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(hello)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      const selection = window.getSelection()
      selection.selectAllChildren(document.querySelector('.site-example code'))
    }
  }
  return (
    <div className="site-example">
      <div>
        <span>main.az</span>
        <button type="button" onClick={copy} aria-label="Copy example">{copied ? <><Check /> Copied</> : <Copy />}</button>
      </div>
      <pre><code>{hello.split('\n').map((line, index) => (
        <span className="site-code-line" key={index}>
          {line.split(/(module|import|func|main|println|".*")/).map((part, i) =>
            i % 2 ? <b key={i} className={part[0] === '"' ? 'literal' : ['main', 'println'].includes(part) ? 'call' : ''}>{part}</b> : part
          )}
        </span>
      ))}</code></pre>
    </div>
  )
}

function Overview() {
  return (
    <>
      <header className="site-intro site-intro--home">
        <div>
          <span className="page-kicker">Developer ecosystem</span>
          <h1>Build with Azora</h1>
          <p>Write your first Azora program, build a game with the Engine and edit its scenes in Studio.</p>
          <div className="site-actions">
            <a className="button button--primary" href="/playground?example=hello"><Play />Try in Playground</a>
            <a className="button button--quiet" href="/lang-book"><BookOpen />Read the book</a>
          </div>
        </div>
        <Example />
      </header>
      <section className="site-section">
        <h2>Explore the ecosystem</h2>
        <div className="site-products">
          {ecosystem.filter(item => products[item.to]).map(({ to, icon: Icon }) => (
            <Link to={to} key={to}>
              <Icon size={25} />
              <h3>{products[to].name}<ArrowRight /></h3>
              <p>{products[to].summary}</p>
            </Link>
          ))}
        </div>
      </section>
      <div className="site-resources">
        <section>
          <h2>Books & reference</h2>
          {resources.slice(1).map(({ label, to, icon: Icon }) => (
            <a key={to} href={to}><Icon />{label}<ArrowRight /></a>
          ))}
        </section>
        <section>
          <h2>Community</h2>
          <Link to="/forum"><MessagesSquare />Developer forum<ArrowRight /></Link>
          <Link to="/community"><MessageCircle />Community channels<ArrowRight /></Link>
          <Link to="/donate"><Heart />Support development<ArrowRight /></Link>
        </section>
      </div>
    </>
  )
}

function Product({ path, product }) {
  const [label, href] = product.action
  return (
    <>
      <header className="site-intro">
        <span className="page-kicker">Ecosystem</span>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <div className="site-actions">
          <a className="button button--primary" href={href}><BookOpen />{label}</a>
          {path !== '/studio' && <a className="button button--quiet" href={path === '/lang' ? '/playground?example=project' : '/playground?example=cube'}><Play />{path === '/lang' ? 'Try the starter project' : 'Try a 3D example'}</a>}
          <a className="button button--quiet" href={github + '/azora-' + path.slice(1)}><Github />Source</a>
        </div>
      </header>
      {path === '/studio' && <MacDownload />}
      <Directory title={path === '/studio' ? 'Working in Studio' : 'Start building'} links={product.links} />
    </>
  )
}

function Community({ donate }) {
  return (
    <>
      <header className="site-intro">
        <span className="page-kicker">Community</span>
        <h1>{donate ? 'Support Azora' : 'Community channels'}</h1>
        <p>{donate ? 'Contributions fund development, build infrastructure and hosting for the Azora community.' : 'Get help on the forum, meet other developers and follow updates to the language, Engine and Studio.'}</p>
        <div className="site-actions">
          <Link className="button button--primary" to={donate ? '/community' : '/donate'}>{donate ? 'Community channels' : 'Support Azora'}<ArrowRight /></Link>
          <Link className="button button--quiet" to="/forum">Visit the forum</Link>
        </div>
      </header>
      <Directory title={donate ? 'Ways to contribute' : 'Find us online'} links={donate ? support : channels} />
      {donate && <section className="site-section">
        <h2>Sponsors</h2>
        <p><a href="https://mereagames.com">Merea Games</a> · Gold</p>
        <p>Mihaela Gheorghe · Bronze</p>
      </section>}
    </>
  )
}

export default function SitePage({ path }) {
  return (
    <div className="site-page">
      {path === '/' ? <Overview /> : products[path]
        ? <Product path={path} product={products[path]} />
        : <Community donate={path === '/donate'} />}
      <footer><Link to="/">Azora Dev</Link><Link to="/forum">Forum</Link><a href={github}>GitHub <ArrowUpRight /></a></footer>
    </div>
  )
}
