import { useCallback, useEffect, useRef, useState } from 'react'
import Boot from './Boot'
import Snake from './Snake'
import './styles/Monitor.css'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function initialMode() {
  if (location.hash || reduced()) return 'on'
  try { if (sessionStorage.getItem('signed-in')) return 'on' } catch { /* Private browsing */ }
  return 'boot'
}

function Dial({ value, adjust }) {
  const drag = useRef(null)
  function begin(e) {
    if (e.button !== 0) return
    e.preventDefault()
    e.currentTarget.focus({ preventScroll:true })
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x:e.clientX, y:e.clientY, value }
  }
  function turn(e) {
    const start = drag.current
    if (!start || !e.currentTarget.hasPointerCapture(e.pointerId)) return
    const delta = e.clientX - start.x + start.y - e.clientY
    adjust(Math.max(0, Math.min(100, Math.round(start.value + delta * .8))))
  }
  return <label className="dial" title="Brightness · drag up or right to brighten"
    style={{ '--angle': (value * 2.7 - 135) + 'deg' }}>
    <input type="range" min="0" max="100" aria-label="Brightness" value={value}
      onChange={e => adjust(e.target.valueAsNumber)}
      onPointerDown={begin} onPointerMove={turn} onLostPointerCapture={() => { drag.current = null }}/>
    <span aria-hidden="true" className="knob" />
  </label>
}

function Glass() {
  return <div className="glass" aria-hidden="true">
    <svg viewBox="0 0 800 600" preserveAspectRatio="none">
      <g fill="#e3f6ff">
        <path d="M28 55 Q34 31 64 27 L86 24 Q55 104 56 190 L13 216 Q11 102 28 55"/>
        <path d="M96 23 Q149 17 214 19 Q171 74 157 144 L64 186 Q65 90 96 23"/>
        <path d="M13 228 L56 201 L61 281 L18 315 Z M65 197 L155 157 L147 233 L70 277 Z"/>
        <path d="M742 46 Q773 68 781 207 L775 215 Q765 86 742 46"/>
      </g>
    </svg>
  </div>
}

export default function Monitor({ children }) {
  const [mode, setMode] = useState(initialMode)
  const [brightness, setBrightness] = useState(() => {
    try { return Number(localStorage.getItem('vt-brightness') ?? 65) } catch { return 65 }
  })
  const screen = useRef(null)
  const casing = useRef(null)
  useEffect(() => {
    let dispose
    let mounted = true
    import('./housing').then(({ mountHousing }) => {
      if (mounted) dispose = mountHousing(casing.current, screen.current)
    }).catch(() => { /* The CSS housing also works without WebGL. */ })
    return () => {
      mounted = false
      dispose?.()
    }
  }, [])

  const taps = useRef({ time:0, count:0 })
  const powered = mode !== 'off'
  const finish = useCallback(() => {
    setMode('on')
    try { sessionStorage.setItem('signed-in','1') } catch { /* Private browsing */ }
  }, [])

  useEffect(() => {
    try { localStorage.setItem('vt-brightness', String(brightness)) } catch { /* Optional */ }
  }, [brightness])

  useEffect(() => {
    if (mode !== 'on') return
    let buffer = ''
    function unlock(e) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return
      buffer = (buffer + e.key.toLowerCase()).slice(-5)
      if (buffer === 'xyzzy') setMode('game')
    }
    window.addEventListener('keydown', unlock)
    return () => window.removeEventListener('keydown', unlock)
  }, [mode])

  useEffect(() => {
    if (mode === 'game' || (mode === 'boot' && document.activeElement.matches('.switch'))) {
      screen.current.focus({preventScroll:true})
    }
    if (mode === 'on' && document.activeElement.matches('.switch')) {
      screen.current.querySelector('section')?.focus({preventScroll:true})
    }
  }, [mode])

  function tapBadge() {
    if (mode !== 'on') return
    const now = performance.now()
    const count = now - taps.current.time < 450 ? taps.current.count + 1 : 1
    taps.current = { time:now, count }
    if (count === 7) setMode('game')
  }

  function reflect(e) {
    if (e.pointerType !== 'mouse' || reduced()) return
    const box = screen.current.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - .5
    const y = (e.clientY - box.top) / box.height - .5
    screen.current.style.setProperty('--rx', (-x * 6) + '%')
    screen.current.style.setProperty('--ry', (-y * 5) + '%')
  }

  return <main className="monitor" data-mode={mode} onPointerMove={reflect}
    onPointerLeave={() => {
      screen.current.style.removeProperty('--rx')
      screen.current.style.removeProperty('--ry')
    }}>
    <canvas className="housing" ref={casing} aria-hidden="true"/>
    <div className="bezel">
      <div className="screen" ref={screen} tabIndex={-1}>
        {powered ? <div className="phosphor" style={{ filter:'brightness(' + (.48 + brightness * .008) + ')' }}>
          {mode === 'boot' && <Boot finish={finish}/>}
          {mode === 'on' && children}
          {mode === 'game' && <Snake exit={finish}/>}
        </div> : <div className="afterglow" aria-hidden="true"/>}
        <Glass/>
      </div>
    </div>
    <div className="chin">
      <b onClick={tapBadge}>VECTOR <small>VT–80</small></b>
      <i aria-hidden="true"/>
      <Dial value={brightness} adjust={setBrightness}/>
      <span className="led">POWER</span>
      <button className="switch" role="switch" aria-label="Power" aria-checked={powered}
        title={powered ? 'Power off' : 'Power on'}
        onClick={() => setMode(powered ? 'off' : reduced() ? 'on' : 'boot')}>⏻</button>
    </div>
  </main>
}
