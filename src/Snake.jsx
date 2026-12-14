import { useEffect, useReducer, useRef } from 'react'

const size = 20
const directions = { ArrowLeft:-1, ArrowRight:1, ArrowUp:-size, ArrowDown:size }
const initial = { body:[208,207,206], food:214, heading:1, turns:[], phase:'ready' }

function update(game, action) {
  const { body, heading, turns, food, phase } = game
  if (action === 'toggle') {
    if (phase === 'lost' || phase === 'won') return initial
    return { ...game, phase:phase === 'playing' ? 'paused' : 'playing' }
  }
  if (action === 'pause') return phase === 'playing' ? { ...game, phase:'paused' } : game
  if (Object.hasOwn(directions,action)) {
    if (phase !== 'playing' && phase !== 'ready') return game
    const next = directions[action]
    const last = turns.at(-1) ?? heading
    if (last === -next || turns.length >= 2) return game
    return { ...game, phase:'playing', turns:last === next ? turns : [...turns,next] }
  }
  if (phase !== 'playing') return game
  const dir = turns[0] ?? heading
  const head = body[0] + dir
  const growing = head === food
  const rest = growing ? body : body.slice(0,-1)
  const wrapped = Math.abs(head % size - body[0] % size) > 1
  if (head < 0 || head >= size * size || wrapped || rest.includes(head)) {
    return { ...game, phase:'lost' }
  }
  const next = { ...game, body:[head,...rest], heading:dir, turns:turns.slice(1) }
  if (growing) {
    const free = Array.from({length:size * size}, (_, i) => i).filter(i => !next.body.includes(i))
    if (!free.length) return { ...next, phase:'won', food:null }
    next.food = free[Math.floor(action.random * free.length)]
  }
  return next
}

const labels = { ready:'Start', playing:'Pause', paused:'Resume', lost:'Game over · Retry', won:'Cleared · Replay' }

export default function Snake({ exit }) {
  const [{body,food,phase}, dispatch] = useReducer(update, initial)
  const touch = useRef(null)
  const score = body.length - initial.body.length
  useEffect(() => {
    if (phase !== 'playing') return
    const tick = setInterval(() => dispatch({random:Math.random()}), Math.max(80,180-score*4))
    return () => clearInterval(tick)
  }, [phase,score])

  useEffect(() => {
    function keys(e) {
      if (e.key === 'Escape') return exit()
      if (e.target.closest('.chin') || e.metaKey || e.altKey || e.ctrlKey) return
      if (Object.hasOwn(directions,e.key)) {
        e.preventDefault()
        if (!e.repeat) dispatch(e.key)
      } else if ([' ','Enter'].includes(e.key) && !e.target.closest('button')) {
        e.preventDefault()
        if (!e.repeat) dispatch('toggle')
      }
    }
    const pause = () => dispatch('pause')
    window.addEventListener('keydown',keys)
    window.addEventListener('blur',pause)
    document.addEventListener('visibilitychange',pause)
    return () => {
      window.removeEventListener('keydown',keys)
      window.removeEventListener('blur',pause)
      document.removeEventListener('visibilitychange',pause)
    }
  }, [exit])

  function swipe(e) {
    if (!touch.current) return
    const x = e.clientX - touch.current.x
    const y = e.clientY - touch.current.y
    if (Math.max(Math.abs(x),Math.abs(y)) < 10) return
    touch.current = null
    dispatch(Math.abs(x) > Math.abs(y) ? x > 0 ? 'ArrowRight' : 'ArrowLeft' : y > 0 ? 'ArrowDown' : 'ArrowUp')
  }

  return <div className="arcade">
    <header>SNAKE / {String(score).padStart(3,'0')} <button onClick={exit}>Exit [esc]</button></header>
    <svg viewBox={`0 0 ${size} ${size}`} aria-label="Snake board"
      onPointerDown={e => {
        e.currentTarget.setPointerCapture(e.pointerId)
        touch.current = { x:e.clientX, y:e.clientY }
      }} onPointerMove={swipe} onLostPointerCapture={() => { touch.current = null }}>
      <rect x=".02" y=".02" width="19.96" height="19.96" fill="none" stroke="currentColor" strokeWidth=".04" opacity=".6"/>
      {food !== null && <circle cx={food%size+.5} cy={Math.floor(food/size)+.5} r=".33"/>}
      {body.map((cell,i) => <rect key={cell} x={cell%size+.06} y={Math.floor(cell/size)+.06}
        width=".88" height=".88" opacity={i ? .74 : 1}/>)}
    </svg>
    <footer><span>Arrows / swipe</span><button onClick={() => dispatch('toggle')}>{labels[phase]}</button></footer>
  </div>
}
