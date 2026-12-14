/**
 * The hero scene: Ejanla's signature catfish, served on a floating board that
 * burns into view from the bottom edge, with embers rising through the whole
 * hero and a heat shimmer over the top of the dish.
 *
 * Framework-free on purpose — the Vue component only mounts and disposes it.
 * The board is positioned over a DOM "anchor" element, so CSS owns the layout
 * and this file only follows it.
 */
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Group,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  WebGLRenderer,
  type Texture,
} from 'three'

export interface FireBoardSceneOptions {
  /** Element the canvas fills. */
  container: HTMLElement
  /** Element the board sits over; its box drives the board's size and position. */
  anchor: HTMLElement
  imageUrl: string
  /** Width / height of the image. */
  imageAspect: number
  reducedMotion: boolean
  onReady?: () => void
  onError?: () => void
}

export interface FireBoardScene {
  dispose: () => void
}

const NOISE_GLSL = /* glsl */ `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }
`

const BOARD_VERTEX = /* glsl */ `
  uniform float uBend;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.z += sin(uv.y * 3.14159) * uBend;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

const BOARD_FRAGMENT = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uTime;
  uniform float uReveal;
  uniform vec2 uSize;
  varying vec2 vUv;
  ${NOISE_GLSL}
  float roundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  void main() {
    // heat shimmer, strongest at the top where the heat rises off the fish
    float hazeAmt = smoothstep(0.35, 1.0, vUv.y) * 0.012;
    vec2 hz = vec2(
      fbm(vec2(vUv.x * 6.0, vUv.y * 4.0 - uTime * 1.2)) - 0.5,
      fbm(vec2(vUv.x * 5.0 + 7.0, vUv.y * 3.0 - uTime * 0.9)) - 0.5
    );
    vec3 col = texture2D(uMap, vUv + hz * hazeAmt).rgb;

    // warm grade + vignette so the photo sits in the night scene
    col *= vec3(1.05, 1.0, 0.92);
    float vig = smoothstep(1.05, 0.3, length((vUv - 0.5) * vec2(1.25, 1.0)));
    col *= mix(0.62, 1.04, vig);

    // burn-in reveal from the bottom edge
    float n = fbm(vUv * vec2(5.0, 7.0));
    float v = vUv.y + (n - 0.5) * 0.35;
    float front = uReveal * 1.6 - 0.25;
    float shown = 1.0 - smoothstep(front - 0.015, front + 0.015, v);
    float edge = smoothstep(front - 0.14, front, v) * shown;
    col = mix(col, col * 0.35, edge);
    col += mix(vec3(1.0, 0.3, 0.04), vec3(1.0, 0.8, 0.35), edge) * pow(edge, 3.0) * 2.4;

    vec2 p = (vUv - 0.5) * uSize;
    float d = roundedBox(p, uSize * 0.5, 0.06 * uSize.y);
    float alpha = 1.0 - smoothstep(-0.004 * uSize.y, 0.0, d);
    gl_FragColor = vec4(col, alpha * shown);
    #include <colorspace_fragment>
  }
`

const SHADOW_FRAGMENT = /* glsl */ `
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float a = smoothstep(1.0, 0.15, length(p * vec2(0.9, 0.8)));
    gl_FragColor = vec4(0.0, 0.02, 0.01, a * uOpacity);
  }
`

const GLOW_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;
  ${NOISE_GLSL}
  void main() {
    vec2 p = vUv - 0.5;
    float r = length(p * vec2(1.0, 1.25));
    float coals = 0.82 + 0.18 * noise(vec2(uTime * 0.8, 3.0));
    float a = smoothstep(0.5, 0.0, r) * coals * uIntensity;
    vec3 col = mix(vec3(0.95, 0.28, 0.05), vec3(1.0, 0.55, 0.15), smoothstep(0.35, 0.0, r));
    gl_FragColor = vec4(col * a, a);
  }
`

const EMBER_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uHeight;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uLift;
  attribute vec4 aSeed;
  attribute float aSpeed;
  varying float vLife;
  varying float vFlicker;
  void main() {
    float travel = uTime * aSpeed * uLift + aSeed.w * uHeight;
    float y = mod(travel, uHeight);
    vLife = y / uHeight;
    vec3 p = vec3(aSeed.x, y - uHeight * 0.5, aSeed.z);
    // x is later stretched to the view width, so drift amplitudes are small here
    p.x += sin(uTime * 0.7 + aSeed.w * 12.0) * 0.12 * vLife + sin(uTime * 2.3 + aSeed.w * 30.0) * 0.012;
    p.z += cos(uTime * 0.5 + aSeed.w * 9.0) * 0.3 * vLife;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vFlicker = 0.6 + 0.4 * sin(uTime * (6.0 + aSeed.w * 8.0) + aSeed.w * 50.0);
    gl_PointSize = uSize * uPixelRatio * (0.35 + aSeed.y) * (1.0 - vLife * 0.65) * vFlicker / -mv.z;
  }
`

const EMBER_FRAGMENT = /* glsl */ `
  varying float vLife;
  varying float vFlicker;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float core = pow(smoothstep(0.5, 0.0, d), 1.8);
    vec3 col = mix(vec3(1.0, 0.86, 0.5), vec3(1.0, 0.42, 0.08), smoothstep(0.0, 0.4, vLife));
    col = mix(col, vec3(0.7, 0.14, 0.03), smoothstep(0.45, 1.0, vLife));
    float a = core * smoothstep(0.0, 0.08, vLife) * (1.0 - smoothstep(0.7, 1.0, vLife)) * vFlicker;
    gl_FragColor = vec4(col * a, a);
  }
`

const FOV = 30
const CAMERA_Z = 10
const BASE_TILT_X = -0.32
const BASE_TILT_Z = 0.13
const REVEAL_SECONDS = 2.2

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export function createFireBoardScene(options: FireBoardSceneOptions): FireBoardScene {
  const { container, anchor, reducedMotion } = options

  if (!supportsWebGL()) {
    options.onError?.()
    return { dispose: () => {} }
  }

  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = SRGBColorSpace
  renderer.setClearColor(0x000000, 0)
  const canvas = renderer.domElement
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none'
  canvas.setAttribute('aria-hidden', 'true')
  container.appendChild(canvas)

  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 60)
  camera.position.set(0, 0, CAMERA_Z)

  // ── board ────────────────────────────────────────────────────────────────
  const aspect = options.imageAspect
  const boardGroup = new Group()
  scene.add(boardGroup)

  const boardUniforms = {
    uMap: { value: null as Texture | null },
    uTime: { value: 0 },
    uReveal: { value: 0 },
    uBend: { value: 0.03 },
    uSize: { value: new Vector2(aspect, 1) },
  }
  const boardGeometry = new PlaneGeometry(aspect, 1, 1, 24)
  const boardMaterial = new ShaderMaterial({
    uniforms: boardUniforms,
    vertexShader: BOARD_VERTEX,
    fragmentShader: BOARD_FRAGMENT,
    transparent: true,
  })
  const board = new Mesh(boardGeometry, boardMaterial)
  board.visible = false
  boardGroup.add(board)

  const shadowUniforms = { uOpacity: { value: 0 } }
  const shadowGeometry = new PlaneGeometry(aspect * 1.35, 1.25)
  const shadowMaterial = new ShaderMaterial({
    uniforms: shadowUniforms,
    vertexShader: BOARD_VERTEX.replace('uniform float uBend;', 'float uBend = 0.0;'),
    fragmentShader: SHADOW_FRAGMENT,
    transparent: true,
    depthWrite: false,
  })
  const shadow = new Mesh(shadowGeometry, shadowMaterial)
  shadow.position.set(0.05, -0.06, -0.12)
  boardGroup.add(shadow)

  // ── glow behind the board ──────────────────────────────────────────────────
  const glowUniforms = { uTime: { value: 0 }, uIntensity: { value: 0 } }
  const glowGeometry = new PlaneGeometry(1, 1)
  const glowMaterial = new ShaderMaterial({
    uniforms: glowUniforms,
    vertexShader: BOARD_VERTEX.replace('uniform float uBend;', 'float uBend = 0.0;'),
    fragmentShader: GLOW_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  })
  const glow = new Mesh(glowGeometry, glowMaterial)
  scene.add(glow)

  // ── embers ─────────────────────────────────────────────────────────────────
  const small = container.clientWidth < 768
  const emberCount = reducedMotion ? 90 : small ? 170 : 380
  const seeds = new Float32Array(emberCount * 4)
  const speeds = new Float32Array(emberCount)
  for (let i = 0; i < emberCount; i++) {
    const spread = Math.random() < 0.6 ? 0.45 : 1 // most embers hug the fire
    seeds[i * 4] = (Math.random() - 0.5) * 2 * spread // x, scaled to the view later
    seeds[i * 4 + 1] = Math.random() // size
    seeds[i * 4 + 2] = -2.5 + Math.random() * 4.5 // depth
    seeds[i * 4 + 3] = Math.random() // phase
    speeds[i] = 0.35 + Math.random() * 0.75
  }
  const emberGeometry = new BufferGeometry()
  emberGeometry.setAttribute('position', new BufferAttribute(new Float32Array(emberCount * 3), 3))
  emberGeometry.setAttribute('aSeed', new BufferAttribute(seeds, 4))
  emberGeometry.setAttribute('aSpeed', new BufferAttribute(speeds, 1))
  const emberUniforms = {
    uTime: { value: 0 },
    uHeight: { value: 8 },
    uSize: { value: small ? 70 : 90 },
    uPixelRatio: { value: renderer.getPixelRatio() },
    uLift: { value: 1 },
  }
  const emberMaterial = new ShaderMaterial({
    uniforms: emberUniforms,
    vertexShader: EMBER_VERTEX,
    fragmentShader: EMBER_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  })
  const embers = new Points(emberGeometry, emberMaterial)
  embers.frustumCulled = false
  scene.add(embers)

  // ── layout: follow the DOM anchor ─────────────────────────────────────────
  const view = { width: 1, height: 1, worldW: 1, worldH: 1 }
  const anchorWorld = { x: 0, y: 0, scale: 1 }

  function layout() {
    const width = container.clientWidth || 1
    const height = container.clientHeight || 1
    view.width = width
    view.height = height
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()

    view.worldH = 2 * CAMERA_Z * Math.tan((FOV * Math.PI) / 360)
    view.worldW = view.worldH * camera.aspect

    const c = container.getBoundingClientRect()
    const a = anchor.getBoundingClientRect()
    const cx = (a.left + a.width / 2 - c.left) / width
    const cy = (a.top + a.height / 2 - c.top) / height
    anchorWorld.x = (cx - 0.5) * view.worldW
    anchorWorld.y = -(cy - 0.5) * view.worldH
    // the tilt foreshortens the board, so scale up a touch to fill the slot
    anchorWorld.scale = (a.height / height) * view.worldH * 1.04

    boardGroup.position.set(anchorWorld.x, anchorWorld.y, 0)
    boardGroup.scale.setScalar(anchorWorld.scale)
    glow.position.set(anchorWorld.x, anchorWorld.y - anchorWorld.scale * 0.12, -1.2)
    glow.scale.set(anchorWorld.scale * 2.4, anchorWorld.scale * 2.0, 1)

    // embers: wide enough to drift across the whole hero, centred on the fire
    embers.position.set(anchorWorld.x * 0.7, 0, 0)
    embers.scale.set(view.worldW * 0.55, 1, 1)
    emberUniforms.uHeight.value = view.worldH * 1.15
  }

  // ── input ─────────────────────────────────────────────────────────────────
  const pointer = { x: 0, y: 0 }
  const tilt = { x: BASE_TILT_X, y: 0, z: BASE_TILT_Z }
  let scrollProgress = 0

  function onPointerMove(e: PointerEvent) {
    if (e.pointerType === 'touch') return
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1
  }

  function onScroll() {
    const rect = container.getBoundingClientRect()
    scrollProgress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)))
  }

  // ── texture ───────────────────────────────────────────────────────────────
  let revealStart = -1
  let texture: Texture | null = null
  const loader = new TextureLoader()
  loader.setCrossOrigin('anonymous')
  loader.load(
    options.imageUrl,
    (tex) => {
      if (disposed) {
        tex.dispose()
        return
      }
      tex.colorSpace = SRGBColorSpace
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
      texture = tex
      boardUniforms.uMap.value = tex
      board.visible = true
      revealStart = clockSeconds()
      if (reducedMotion) boardUniforms.uReveal.value = 1
      options.onReady?.()
      requestRender()
    },
    undefined,
    () => options.onError?.(),
  )

  // ── loop ──────────────────────────────────────────────────────────────────
  const t0 = performance.now()
  const clockSeconds = () => (performance.now() - t0) / 1000
  let raf = 0
  let running = false
  let inView = true
  let disposed = false

  function frame() {
    raf = 0
    const t = reducedMotion ? 4 : clockSeconds()

    if (revealStart >= 0 && !reducedMotion) {
      const p = Math.min(1, (t - revealStart) / REVEAL_SECONDS)
      boardUniforms.uReveal.value = 1 - Math.pow(1 - p, 3)
    }
    const reveal = boardUniforms.uReveal.value
    shadowUniforms.uOpacity.value = 0.55 * reveal
    glowUniforms.uIntensity.value = 0.25 + 0.55 * reveal

    boardUniforms.uTime.value = t
    glowUniforms.uTime.value = t
    emberUniforms.uTime.value = t
    emberUniforms.uLift.value = 1 + scrollProgress * 1.5

    if (!reducedMotion) {
      const sway = Math.sin(t * 0.6) * 0.03
      const targetX = BASE_TILT_X + pointer.y * 0.1 - scrollProgress * 0.35
      const targetY = pointer.x * 0.22 + sway
      const targetZ = BASE_TILT_Z - pointer.x * 0.05
      tilt.x += (targetX - tilt.x) * 0.06
      tilt.y += (targetY - tilt.y) * 0.06
      tilt.z += (targetZ - tilt.z) * 0.06
      boardGroup.position.y = anchorWorld.y + Math.sin(t * 0.9) * 0.04 * anchorWorld.scale + scrollProgress * 0.6
    }
    boardGroup.rotation.set(tilt.x, tilt.y, tilt.z)

    renderer.render(scene, camera)
    if (running) raf = requestAnimationFrame(frame)
  }

  function requestRender() {
    if (!raf) raf = requestAnimationFrame(frame)
  }

  function start() {
    if (running || reducedMotion || disposed) return
    running = true
    requestRender()
  }

  function stop() {
    running = false
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }

  const syncRunning = () => (inView && !document.hidden ? start() : stop())

  const resizeObserver = new ResizeObserver(() => {
    layout()
    requestRender()
  })
  resizeObserver.observe(container)
  resizeObserver.observe(anchor)

  const intersection = new IntersectionObserver(([entry]) => {
    inView = !!entry?.isIntersecting
    syncRunning()
  })
  intersection.observe(container)

  document.addEventListener('visibilitychange', syncRunning)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })

  layout()
  onScroll()
  if (reducedMotion) requestRender()
  else start()

  return {
    dispose() {
      disposed = true
      stop()
      resizeObserver.disconnect()
      intersection.disconnect()
      document.removeEventListener('visibilitychange', syncRunning)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      for (const g of [boardGeometry, shadowGeometry, glowGeometry, emberGeometry]) g.dispose()
      for (const m of [boardMaterial, shadowMaterial, glowMaterial, emberMaterial]) m.dispose()
      texture?.dispose()
      renderer.dispose()
      canvas.remove()
    },
  }
}
