import {
  BufferGeometry, Color, DirectionalLight, Float32BufferAttribute, HemisphereLight,
  Mesh, MeshPhongMaterial, PerspectiveCamera, Scene, WebGLRenderer,
} from 'three'

// Join a series of rounded rectangular cross-sections, from the rear shell
// around the lip and down the inside of the recess to the glass.
function housing(width, height, glass) {
  const points = [], colors = [], triangles = []
  const steps = 14
  const count = 4 * (steps + 1)
  const unit = Math.min(1, glass.x / 53, glass.y / 47)
  const radius = Math.min(36, width * .07)
  const innerX = glass.width * .07
  const innerY = glass.height * .09
  function ring(x, y, w, h, rx, ry, depth, tint) {
    const first = points.length / 3
    const color = new Color(tint)
    for (let corner = 0; corner < 4; corner++) {
      const cx = x - width / 2 + (corner === 0 || corner === 3 ? w - rx : rx)
      const cy = height / 2 - y - (corner < 2 ? ry : h - ry)
      for (let step = 0; step <= steps; step++) {
        const angle = (corner + step / steps) * Math.PI / 2
        const i = points.length / 3
        points.push(cx + rx * Math.cos(angle), cy + ry * Math.sin(angle), depth * unit)
        colors.push(color.r, color.g, color.b)
        if (!first) continue
        const j = first + (i - first + 1) % count
        triangles.push(i-count, j-count, i, i, j-count, j)
      }
    }
  }
  function outer(inset, depth, color) {
    const d = inset * unit
    ring(d,d,width-2*d,height-2*d,radius-d,radius-d,depth,color)
  }
  function inner(offset, depth, color) {
    const d = offset * unit
    ring(glass.x-d,glass.y-d,glass.width+2*d,glass.height+2*d,innerX+d,innerY+d,depth,color)
  }
  outer(9,-128,0x504e46)
  outer(3,-118,0x938f81)
  outer(1,-65,0xbdb8a7)
  outer(1,-61,0x665f54)
  outer(3,-60,0x25231f)
  outer(3,-55,0x25231f)
  outer(0,-53,0x58564c)
  outer(0,-49,0xbbb8a6)
  outer(0,-12,0xd7d0bc)
  outer(1,-7,0xdcd6c4)
  outer(4,-3,0xe2dcc9)
  outer(9,-.5,0xded8c5)
  outer(14,0,0xd7d1be)
  inner(29,0,0xd8d2bf)
  inner(24,-.4,0xded8c6)
  inner(21,-1.7,0xd7d1bf)
  inner(18,-5,0xcac5b5)
  inner(8,-22,0xaca695)
  inner(5,-25,0x777568)
  inner(-2,-26,0x262922)
  inner(-14,-26,0x181b17)
  const geometry = new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(points,3))
  geometry.setAttribute('color',new Float32BufferAttribute(colors,3))
  geometry.setIndex(triangles)
  geometry.computeVertexNormals()
  return geometry
}

export function mountHousing(canvas, screen) {
  const host = canvas.parentElement
  const gl = canvas.getContext('webgl2',{alpha:true,antialias:true})
  if (!gl) return
  const renderer = new WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
  const scene = new Scene()
  const camera = new PerspectiveCamera()
  const light = new DirectionalLight(0xfff7e6, 2.4)
  const fill = new DirectionalLight(0xe0f4ff, .68)
  fill.position.set(1,.1,.8)
  scene.add(light,fill,new HemisphereLight(0xfff9ef,0x867e73,1.65))
  const shell = new Mesh(new BufferGeometry(),new MeshPhongMaterial({
    vertexColors:true, shininess:26, specular:0x26231d,
  }))
  scene.add(shell)

  let frame, width, height, distance
  let x = 0, y = 0, targetX = 0, targetY = 0
  function render() {
    frame = null
    x += (targetX - x) * .15
    y += (targetY - y) * .15
    // Off-axis projection keeps the DOM controls fixed on the front plane.
    const spread = Math.min(1, Math.max(0,(window.innerWidth - host.clientWidth) / 95))
    const cx = width * (.60 + .43*spread + .49*x)
    const cy = height * (-.85 - .42*y)
    camera.position.set(cx,cy,distance)
    camera.setViewOffset(width,height,-cx,cy,width,height)
    light.position.set(-.86 + x * .65,1.2 - y * .5,1.45)
    renderer.render(scene,camera)
    if (Math.abs(targetX-x) + Math.abs(targetY-y) > .002) schedule()
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(render)
  }
  function resize() {
    const rect = host.getBoundingClientRect()
    const glass = screen.getBoundingClientRect()
    width = canvas.clientWidth
    height = canvas.clientHeight
    distance = Math.max(width,height) * 2.25
    camera.fov = Math.atan(height / (2*distance)) * 360 / Math.PI
    camera.near = distance * .5
    camera.far = distance * 2
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.75))
    renderer.setSize(width,height,false)
    shell.geometry.dispose()
    shell.geometry = housing(rect.width,rect.height,{
      x:glass.x-rect.x, y:glass.y-rect.y, width:glass.width, height:glass.height,
    })
    schedule()
  }
  function move(e) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const box = host.getBoundingClientRect()
    targetX = (e.clientX - box.x) / box.width - .5
    targetY = (e.clientY - box.y) / box.height - .5
    schedule()
  }
  function reset() {
    targetX = targetY = 0
    schedule()
  }
  function lost() { host.classList.remove('solid') }
  function ready() {
    resize()
    host.classList.add('solid')
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  observer.observe(screen)
  host.addEventListener('pointermove',move)
  host.addEventListener('pointerleave',reset)
  canvas.addEventListener('webglcontextlost',lost)
  canvas.addEventListener('webglcontextrestored',ready)
  ready()
  return () => {
    observer.disconnect()
    host.removeEventListener('pointermove',move)
    host.removeEventListener('pointerleave',reset)
    canvas.removeEventListener('webglcontextlost',lost)
    canvas.removeEventListener('webglcontextrestored',ready)
    cancelAnimationFrame(frame)
    lost()
    shell.geometry.dispose()
    shell.material.dispose()
    renderer.dispose()
  }
}
