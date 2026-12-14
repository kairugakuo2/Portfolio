import { useLayoutEffect, useRef, useState } from 'react'
import './styles/ScrollPane.css'

export default function ScrollPane({ panel, label, children }) {
  const content = useRef(null)
  const rail = useRef(null)
  const drag = useRef(null)
  const [range, setRange] = useState({ max:0, height:0, top:0 })

  useLayoutEffect(() => {
    const view = panel.current
    function measure() {
      const height = view.clientHeight
      const max = view.scrollHeight - height
      setRange({ height, max, top:Math.max(0, Math.min(max, view.scrollTop)) })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(view)
    observer.observe(content.current)
    view.addEventListener('scroll', measure)
    measure()
    return () => {
      observer.disconnect()
      view.removeEventListener('scroll', measure)
    }
  }, [panel])

  const { max, height, top } = range
  const fraction = height / (max + height || 1)
  const position = max ? top / max : 0
  const shift = delta => panel.current.scrollBy(0,delta)

  function grab(e) {
    if (e.button !== 0) return
    e.preventDefault()
    const grip = e.currentTarget
    grip.setPointerCapture(e.pointerId)
    drag.current = { y:e.clientY, top, travel:rail.current.clientHeight - grip.offsetHeight }
  }
  function move(e) {
    const start = drag.current
    if (!start || !start.travel || !e.currentTarget.hasPointerCapture(e.pointerId)) return
    panel.current.scrollTop = start.top + (e.clientY - start.y) * max / start.travel
  }
  function keys(e) {
    const distances = { ArrowUp:-44, ArrowDown:44, PageUp:-height, PageDown:height, Home:-max, End:max }
    if (!Object.hasOwn(distances,e.key)) return
    e.preventDefault()
    e.stopPropagation()
    shift(distances[e.key])
  }
  return <div className="reader">
    <section ref={panel} id="terminal-content" tabIndex={0} aria-label={label}>
      <div ref={content} className="scroll-content">{children}</div>
    </section>
    {max > 0 && <div className="scrollbar" onWheel={e => shift(e.deltaY * (e.deltaMode === 1 ? 16 : 1))}>
      <button aria-label="Scroll up" onClick={() => shift(-44)} disabled={top <= 0}/>
      <div className="rail" ref={rail} onPointerDown={e => {
        if (e.target === e.currentTarget) shift((e.clientY < rail.current.firstChild.getBoundingClientRect().top ? -1 : 1) * height * .85)
      }}>
        <div className="grip" role="scrollbar" aria-label={label} tabIndex={0}
          aria-controls="terminal-content" aria-valuenow={Math.round(position * 100)}
          style={{ height:fraction * 100 + '%', top:position * 100 + '%', transform:'translateY(-' + position * 100 + '%)' }}
          onKeyDown={keys} onPointerDown={grab} onPointerMove={move} onLostPointerCapture={() => { drag.current = null }}/>
      </div>
      <button aria-label="Scroll down" onClick={() => shift(44)} disabled={top >= max - .5}/>
    </div>}
  </div>
}
