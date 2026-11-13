import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/** 32 Voronoi centres of a truncated icosahedron: 12 icosa vertices (pentagons) + 20 face centres (hexagons). */
function ballCentres() {
  const t = (1 + Math.sqrt(5)) / 2
  const v = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ].map(a => new THREE.Vector3(...(a as [number, number, number])).normalize())
  const f = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ].map(([a, b, c]) => v[a].clone().add(v[b]).add(v[c]).normalize())
  return [...v, ...f]
}

const vert = /* glsl */ `
varying vec3 vObj; varying vec3 vN; varying vec3 vV;
void main(){
  vObj = normalize(position);
  vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`
const frag = /* glsl */ `
uniform vec3 uC[32]; varying vec3 vObj; varying vec3 vN; varying vec3 vV;
void main(){
  float d1 = -1.0, d2 = -1.0; int idx = 0;
  for(int i=0;i<32;i++){
    float d = dot(vObj, uC[i]);
    if(d > d1){ d2 = d1; d1 = d; idx = i; } else if(d > d2){ d2 = d; }
  }
  float seam = smoothstep(0.0, 0.045, d1 - d2);
  vec3 white = vec3(0.93,0.95,0.98);
  vec3 black = vec3(0.025,0.03,0.04);
  vec3 base = idx < 12 ? black : white;
  base = mix(vec3(0.06,0.27,0.53), base, seam);
  vec3 N = normalize(vN); vec3 V = normalize(vV);
  vec3 L1 = normalize(vec3(-0.5,0.8,0.7)); vec3 L2 = normalize(vec3(0.9,0.1,0.3));
  float diff = max(dot(N,L1),0.0)*0.9 + max(dot(N,L2),0.0)*0.35 + 0.18;
  vec3 H = normalize(L1+V); float spec = pow(max(dot(N,H),0.0), 60.0) * (idx<12?0.8:0.45);
  float rim = pow(1.0 - max(dot(N,V),0.0), 3.0);
  vec3 col = base*diff + spec + vec3(0.97,0.8,0.1)*rim*0.85;
  gl_FragColor = vec4(col,1.0);
}`

interface Props { variant?: 'hero' | 'small'; className?: string; showBall?: boolean }

export default function Football3D({ variant = 'hero', className = '', showBall = true }: Props) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.z = 6

    const ballMat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: { uC: { value: ballCentres() } } })
    const ball = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 96), ballMat)
    const group = new THREE.Group()
    group.add(ball)
    group.visible = showBall
    scene.add(group)

    // glow halo behind the ball
    const haloTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128
      const g = c.getContext('2d')!; const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64)
      gr.addColorStop(0, 'rgba(248,203,26,.55)'); gr.addColorStop(0.5, 'rgba(248,203,26,.12)'); gr.addColorStop(1, 'rgba(248,203,26,0)')
      g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c)
    })()
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, blending: THREE.AdditiveBlending, depthWrite: false }))
    halo.scale.set(5.4, 5.4, 1); halo.position.z = -1
    group.add(halo)

    // atmospheric particles (dust & embers drifting upward)
    let points: THREE.Points | null = null
    let speeds: Float32Array | null = null
    if (variant === 'hero') {
      const N = 380
      const pos = new Float32Array(N * 3); speeds = new Float32Array(N)
      const col = new Float32Array(N * 3)
      for (let i = 0; i < N; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 22; pos[i * 3 + 1] = (Math.random() - 0.5) * 12; pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1
        speeds[i] = 0.1 + Math.random() * 0.45
        const green = Math.random() < 0.45
        col.set(green ? [0.97, 0.8, 0.1] : [0.8, 0.9, 1], i * 3)
      }
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3))
      const dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d')!; const r = x.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, '#fff'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c) })()
      points = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.09, map: dot, vertexColors: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }))
      scene.add(points)
    }

    const base = new THREE.Vector3()
    const mouse = { x: 0, y: 0 }
    const onMove = (e: PointerEvent) => { mouse.x = (e.clientX / window.innerWidth - 0.5) * 2; mouse.y = (e.clientY / window.innerHeight - 0.5) * 2 }
    window.addEventListener('pointermove', onMove)

    const resize = () => {
      const w = el.clientWidth || 1, h = el.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      if (variant === 'hero') {
        const halfH = Math.tan((35 / 2) * Math.PI / 180) * 6, halfW = halfH * camera.aspect
        const portrait = camera.aspect < 0.9
        group.scale.setScalar(portrait ? 0.5 : Math.min(1.05, halfH * 0.3))
        base.set(portrait ? halfW * 0.55 : halfW * 0.74, portrait ? halfH * 0.5 : halfH * 0.42, 0)
        group.position.copy(base)
      } else {
        group.scale.setScalar(1.0)
        halo.scale.set(3.6, 3.6, 1)
      }
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(el)

    let visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 }); io.observe(el)

    const clock = new THREE.Clock()
    let raf = 0
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      const t = clock.getElapsedTime()
      if (!reduce) {
        ball.rotation.y = t * 0.55; ball.rotation.x = 0.35 + Math.sin(t * 0.4) * 0.15; ball.rotation.z = t * 0.12
        group.position.y = base.y + Math.sin(t * 1.1) * 0.12
        group.rotation.y += (mouse.x * 0.35 - group.rotation.y) * 0.05
        group.rotation.x += (mouse.y * 0.2 - group.rotation.x) * 0.05
        camera.position.x += (mouse.x * 0.4 - camera.position.x) * 0.04
        camera.position.y += (-mouse.y * 0.25 - camera.position.y) * 0.04
        camera.lookAt(0, 0, 0)
        if (points && speeds) {
          const p = points.geometry.attributes.position as THREE.BufferAttribute
          for (let i = 0; i < p.count; i++) {
            let y = p.getY(i) + speeds[i] * 0.012
            if (y > 6) y = -6
            p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(t * 0.5 + i) * 0.0015)
          }
          p.needsUpdate = true
        }
      }
      renderer.render(scene, camera)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      window.removeEventListener('pointermove', onMove)
      scene.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose?.(); const mat = m.material as THREE.Material | undefined; mat?.dispose?.() })
      haloTex.dispose(); renderer.dispose(); renderer.domElement.remove()
    }
  }, [variant, showBall])

  return <div ref={host} className={className} aria-hidden="true" />
}
