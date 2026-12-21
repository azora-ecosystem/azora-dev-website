import { ArrowRight, ArrowUpRight, BookOpen, Box, CodeXml, Github, Layers3, Heart, MessageCircle, MessagesSquare, Play } from 'lucide-react'
import { Link } from '../router.jsx'
import { resources } from '../navigation.js'
import MacDownload from '../components/MacDownload.jsx'
import Workbench, { SampleEditor } from '../components/Workbench.jsx'
import './site.css'

const github = 'https://github.com/azoralabs'
const products = {
  '/lang': {
    name: 'Azora Language',
    summary: 'A systems language with explicit ownership, typed errors and built-in tests.',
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
    summary: 'A real-time engine for building 2D and 3D games with Azora.',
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
    summary: 'A visual editor to assemble scenes, tune properties and preview your game.',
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

const productCards = [
  ['/lang', CodeXml, 'Learn the language'],
  ['/engine', Box, 'Explore the engine'],
  ['/studio', Layers3, 'Explore Studio'],
]

function Overview() {
  return (
    <>
      <section className="landing-hero">
        <div className="landing-copy">
          <h1>From code <br />to <em>worlds.</em></h1>
          <p>One language. One engine. One creative environment.</p>
          <div className="landing-actions">
            <a className="button button--primary" href="#ecosystem">Explore Azora <ArrowRight /></a>
            <a className="button button--quiet" href="/docs">Read the docs <ArrowUpRight /></a>
          </div>
        </div>
        <Workbench />
      </section>

      <section className="landing-products" aria-label="Ecosystem" id="ecosystem">
        {productCards.map(([path, Icon, action]) => (
          <Link to={path} key={path}>
            <Icon className="landing-icon" strokeWidth={1.6} />
            <div>
              <h2>{products[path].name}</h2>
              <p>{products[path].summary}</p>
              <strong>{action}<ArrowRight /></strong>
            </div>
          </Link>
        ))}
      </section>

      <section className="landing-learn">
        <SampleEditor />
        <div>
          <h2>A developer-first<br />foundation for worlds.</h2>
          <p>Start with a few lines of Azora. Open the example in Playground, change the code and run it in your browser.</p>
          <Link to="/lang">Discover Azora Language <ArrowRight /></Link>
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

function Roadmap() {
  const language = github + '/azora-lang/blob/main/ROADMAPs/VERSION_0_1_ROADMAP.MD'
  const engine = github + '/azora-engine/blob/main/ROADMAPs/VERSION_0_1_ROADMAP.md'
  return (
    <>
      <header className="site-intro">
        <span className="page-kicker">Azora 0.1</span>
        <h1>Development roadmap</h1>
        <p>Follow the work toward 0.1. The project plans track what has been tested and which features are still in development.</p>
      </header>
      <Directory title="Release plans" links={[
        ['Azora Language', language, 'Follow the compiler, standard library and tooling milestones.'],
        ['Engine & Studio', engine, 'Explore the plans for terrain, water, vehicles and scene editing.'],
        ['Implementation checklists', github + '/azora-engine/tree/main/ROADMAPs/0.1', 'Browse the goals and verification steps for each Engine system.'],
      ]} />
    </>
  )
}

function Product({ path, product }) {
  const [label, href] = product.action
  return (
    <>
      <header className="site-intro">
        {path === '/engine' && <img className="engine-logo" src="/assets/azora-engine-logo.png" alt="Azora Engine" />}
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
    <div className={path === '/' ? 'site-page landing' : 'site-page'}>
      {path === '/' ? <Overview /> : path === '/roadmap' ? <Roadmap /> : products[path]
        ? <Product path={path} product={products[path]} />
        : <Community donate={path === '/donate'} />}
      <footer><Link to="/">Azora Dev</Link><Link to="/forum">Forum</Link><a href={github}>GitHub <ArrowUpRight /></a></footer>
    </div>
  )
}
