import './styles/App.css'
import ScrollPane from './ScrollPane'
import Monitor from "./Monitor"
import { useEffect, useRef, useState } from 'react'
import About from './sections/About'
import Experience from './sections/Experience'
import Leadership from './sections/Leadership'
import Skills from './sections/Skills'
import Wordmark from './Wordmark'
import { projects } from './projects'

function Contact() {
  return <div className="links">
    <a href="mailto:kairugakuo2@gmail.com">kairugakuo2@gmail.com ↗</a>
    <a href="https://github.com/kairugakuo2">GitHub ↗</a>
    <a href="https://www.linkedin.com/in/gakuo/">LinkedIn ↗</a>
  </div>
}

const pages = { about: About, projects: null, experience: Experience, leadership: Leadership, skills: Skills, contact: Contact }
const summaries = {
  experience: 'Argo Data · Vigil · OU',
  projects: 'Gedis · Training Planner',
  leadership: 'GDG president · 110+ members',
  skills: 'C# · Go · Python · TypeScript',
  about: 'OU · Class of 2027',
  contact: 'Email · GitHub · LinkedIn',
}
const empty = []
const folders = Object.keys(summaries)
const files = projects.map(p => p.github.split('/').pop())
function readPath() {
  const [folder, file] = location.hash.slice(1).split('/')
  if (!folders.includes(folder)) return []
  return folder === 'projects' && files.includes(file) ? [folder, file] : [folder]
}

function Project({ project }) {
  return <>
    <p>{project.description}</p>
    {project.highlights && <ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>}
    <p>{project.tech?.join(' · ')} {project.duration}</p>
    <a href={project.github}>View source on GitHub ↗</a>
  </>
}

export default function App() {
  return <Monitor><Terminal /></Monitor>
}

function Terminal() {
  const [path, setPath] = useState(readPath)
  const [folder, file] = path
  const Page = pages[folder]
  const project = projects[files.indexOf(file)]
  const entries = !folder ? folders : folder === 'projects' && !file ? files : empty
  const parent = '#' + path.slice(0,-1).join('/')
  const panel = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    function navigate() {
      setPath(readPath())
      setActive(0)
      requestAnimationFrame(() => panel.current?.focus())
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    function keydown(e) {
      if (e.target.closest(".chin, .scrollbar") || e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return
      if (folder && ['Escape','Backspace'].includes(e.key)) {
        e.preventDefault()
        location.hash = parent
      }
      if (!entries.length) return
      const rows = panel.current.querySelectorAll('.entry')
      if (['ArrowDown','ArrowUp'].includes(e.key)) {
        e.preventDefault()
        rows[(active + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length].focus()
      } else if (e.key === 'Enter' && !e.target.closest('a,button')) {
        rows[active].click()
      } else if (/^[1-9]$/.test(e.key)) rows[Number(e.key)-1]?.click()
    }
    window.addEventListener('keydown', keydown)
    return () => window.removeEventListener('keydown', keydown)
  }, [active, entries, folder, parent])

  return <>
    <nav aria-label="Current path">
      <div><a href="#">guest@vector:~/resume</a>{path.map((part,i) =>
        <span key={part}>/<a href={'#'+path.slice(0,i+1).join('/')}>{part}</a></span>)}</div>
      {folder ? <a className="back" href={parent}>← Back</a> : <span>VT–80</span>}
    </nav>
    <ScrollPane panel={panel} key={path.join('/')} label={file || folder || 'Home'}>
      {!folder ? <><Wordmark/><p className="intro">Software Engineer Intern · Argo Data</p></>
        : <h1>{project?.name || folder}</h1>}
      {entries.length > 0 && <div className="directory">
        {entries.map((name,i) => <a key={name} className="entry"
          data-active={active === i} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
          href={'#'+[...path,name].join('/')}>
          <span>[{i+1}]</span>{folder ? projects[i].name : name+'/'}{!folder && <small>{summaries[name]}</small>}<span>→</span>
        </a>)}
      </div>}
      {Page && <Page/>}
      {project && <Project project={project}/>}
    </ScrollPane>
    <footer><span>{entries.length ? '↑ ↓ select   ↵ open' : '↑ ↓ scroll'}</span>
      {folder ? <a href={parent}>esc back</a> : <span>1–6 jump</span>}</footer>
  </>
}
