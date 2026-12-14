import { useEffect, useState } from 'react'

export default function Boot({ finish }) {
  const [ms, setMs] = useState(0)
  useEffect(() => {
    const start = performance.now()
    const clock = setInterval(() => setMs(performance.now() - start), 48)
    const timer = setTimeout(finish, 4150)
    function skip(e) {
      if (e.target.closest('.chin') || !['Escape', 'Enter', ' '].includes(e.key)) return
      e.preventDefault()
      finish()
    }
    window.addEventListener('keydown', skip)
    return () => {
      clearInterval(clock)
      clearTimeout(timer)
      window.removeEventListener('keydown', skip)
    }
  }, [finish])

  const memory = Math.min(640, Math.max(0, Math.floor((ms - 520) / 110) * 64))
  return <button className="boot" onClick={finish} aria-label="Skip login">
    <strong>VECTOR  VT–80</strong>
    <span>System ROM  v2.04</span>
    <span className="diagnostics">RAM TEST   {String(memory).padStart(3)} KB {memory === 640 && ' OK'}</span>
    {ms > 1710 && <span>VIDEO      80 × 24   OK</span>}
    {ms > 1980 && <span>SERIAL     9600 8N1  OK</span>}
    {ms > 2260 && <span className="login">vector login: {'guest'.slice(0, Math.max(0, Math.floor((ms - 2390) / 120)))}
      {ms < 3150 && <i/>}</span>}
    {ms > 3150 && <span>guest@vector:~$ {'cd resume'.slice(0, Math.floor((ms - 3150) / 67))}<i/></span>}
    <small>Enter / click to skip</small>
  </button>
}
