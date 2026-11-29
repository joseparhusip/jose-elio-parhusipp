<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import {
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineLoop,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Quaternion,
  Raycaster,
  RingGeometry,
  Scene,
  Sphere,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'
import { feature } from 'topojson-client'
import countries from 'world-atlas/countries-110m.json'
import { useTheme } from '@/composables/useTheme'
import { t } from '@/composables/useLang'

const props = defineProps({
  places: { type: Array, required: true },
})
const emit = defineEmits(['unsupported'])

const { theme } = useTheme()
const wrapEl = ref(null)
const canvasEl = ref(null)
const labels = ref([])
const tapLabel = ref(null)
const focusedPin = ref(-1)
const hint = ref(true)

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const DEG = Math.PI / 180
const IDLE_RETURN_MS = 5000
const RETURN_MS = 1400
const CAMERA_HOME = 3.75
const CAMERA_FOCUS = 3.05
const TAP_SLOP = 6

let renderer = null
let scene = null
let camera = null
let globe = null
let dotsMaterial = null
let shellMaterial = null
let gridMaterial = null
let glowMaterial = null
let glowTexture = null
let orbit = null
let pins = []
let homeQuat = null
let frame = 0
let visible = false
let observer = null
let resizeObserver = null
let start = 0
let lastTime = 0

const rot = new Quaternion()
const display = new Quaternion()
const spin = { x: 0, y: 0 }
let drag = null
let lastInteraction = 0
let returning = null
let settled = true
let swayWeight = 1
let cameraTarget = CAMERA_HOME

const MAP_W = 1024
const MAP_H = 512
let mask = null
let countryNames = []
let dotGeometry = null
let dotNormals = null
let dotBase = null
let dotKinds = null
let pulses = []
let ripples = []
let tapLabelTimer = 0

function toVector(lat, lng, r = 1) {
  const phi = lat * DEG
  const lambda = lng * DEG
  return new Vector3(r * Math.cos(phi) * Math.sin(lambda), r * Math.sin(phi), r * Math.cos(phi) * Math.cos(lambda))
}

function toLatLng(v) {
  const n = v.clone().normalize()
  return { lat: Math.asin(n.y) / DEG, lng: Math.atan2(n.x, n.z) / DEG }
}

function palette() {
  const dark = theme.value !== 'light'
  return {
    shell: dark ? '#14171B' : '#E7EAEE',
    land: dark ? '#A5B0BE' : '#5F6B7A',
    home: dark ? '#4DA3FF' : '#1F7FE0',
    spark: dark ? '#D8ECFF' : '#0B5CB8',
    grid: dark ? '#22272E' : '#D3D8DE',
    glow: dark ? 0.55 : 0.35,
  }
}

let sparkColor = new Color('#D8ECFF')

function applyTheme() {
  if (!shellMaterial) return
  const p = palette()
  shellMaterial.color = new Color(p.shell)
  gridMaterial.color = new Color(p.grid)
  glowMaterial.opacity = p.glow
  sparkColor = new Color(p.spark)
  paintBase(p)
}

function countryMask() {
  const c = document.createElement('canvas')
  c.width = MAP_W
  c.height = MAP_H
  const ctx = c.getContext('2d', { willReadFrequently: true })
  const geo = feature(countries, countries.objects.countries)
  const toX = (lng) => ((lng + 180) / 360) * MAP_W
  const toY = (lat) => ((90 - lat) / 180) * MAP_H
  countryNames = geo.features.map((f) => f.properties?.name || '')
  geo.features.forEach((country, index) => {
    const id = index + 1
    ctx.fillStyle = `rgb(${id & 255}, ${(id >> 8) & 255}, 0)`
    const polygons =
      country.geometry?.type === 'Polygon'
        ? [country.geometry.coordinates]
        : country.geometry?.type === 'MultiPolygon'
          ? country.geometry.coordinates
          : []
    for (const polygon of polygons) {
      for (const offset of [-360, 0, 360]) {
        ctx.beginPath()
        for (const ring of polygon) {
          let prev = null
          ring.forEach(([lngRaw, lat], i) => {
            let lng = lngRaw
            if (prev !== null) {
              while (lng - prev > 180) lng -= 360
              while (prev - lng > 180) lng += 360
            }
            prev = lng
            if (i === 0) ctx.moveTo(toX(lng + offset), toY(lat))
            else ctx.lineTo(toX(lng + offset), toY(lat))
          })
          ctx.closePath()
        }
        ctx.fill('evenodd')
      }
    }
  })
  return ctx.getImageData(0, 0, MAP_W, MAP_H).data
}

function countryAt(lat, lng) {
  if (!mask) return ''
  const px = Math.min(MAP_W - 1, Math.max(0, Math.floor(((lng + 180) / 360) * MAP_W)))
  const py = Math.min(MAP_H - 1, Math.max(0, Math.floor(((90 - lat) / 180) * MAP_H)))
  const k = (py * MAP_W + px) * 4
  if (mask[k + 3] < 128) return ''
  return countryNames[mask[k] + mask[k + 1] * 256 - 1] || ''
}

function landDots() {
  mask = countryMask()
  const positions = []
  const normals = []
  const kinds = []
  const count = 46000
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const a = golden * i
    const x = Math.cos(a) * r
    const z = Math.sin(a) * r
    const name = countryAt(Math.asin(y) / DEG, Math.atan2(x, z) / DEG)
    if (!name) continue
    positions.push(x * 1.004, y * 1.004, z * 1.004)
    normals.push(x, y, z)
    kinds.push(name === 'Indonesia' ? 1 : 0)
  }
  return { positions, normals: new Float32Array(normals), kinds }
}

function paintBase(p) {
  if (!dotGeometry) return
  const land = new Color(p.land)
  const home = new Color(p.home)
  dotBase = new Float32Array(dotKinds.length * 3)
  dotKinds.forEach((kind, i) => {
    const c = kind ? home : land
    dotBase[i * 3] = c.r
    dotBase[i * 3 + 1] = c.g
    dotBase[i * 3 + 2] = c.b
  })
  dotGeometry.setAttribute('color', new Float32BufferAttribute(dotBase.slice(), 3))
}

function makeGlowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(128, 128, 60, 128, 128, 128)
  g.addColorStop(0, 'rgba(31,127,224,0.55)')
  g.addColorStop(0.55, 'rgba(31,127,224,0.18)')
  g.addColorStop(1, 'rgba(31,127,224,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  return new CanvasTexture(c)
}

function build() {
  scene = new Scene()
  camera = new PerspectiveCamera(32, 1, 0.1, 20)
  camera.position.set(0, 0, CAMERA_HOME)

  glowTexture = makeGlowTexture()
  glowMaterial = new SpriteMaterial({ map: glowTexture, transparent: true, depthWrite: false, blending: AdditiveBlending })
  const glow = new Sprite(glowMaterial)
  glow.scale.set(3.1, 3.1, 1)
  scene.add(glow)

  globe = new Group()
  scene.add(globe)

  shellMaterial = new MeshBasicMaterial({ color: '#14171B' })
  globe.add(new Mesh(new SphereGeometry(0.995, 48, 32), shellMaterial))

  const { positions, normals, kinds } = landDots()
  dotKinds = kinds
  dotNormals = normals
  dotGeometry = new BufferGeometry()
  dotGeometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  dotsMaterial = new PointsMaterial({ size: 0.0135, sizeAttenuation: true, vertexColors: true })
  globe.add(new Points(dotGeometry, dotsMaterial))

  gridMaterial = new LineBasicMaterial({ transparent: true, opacity: 0.45 })
  for (let lat = -60; lat <= 60; lat += 30) {
    const pts = []
    for (let lng = 0; lng < 360; lng += 4) pts.push(toVector(lat, lng, 1.002))
    globe.add(new LineLoop(new BufferGeometry().setFromPoints(pts), gridMaterial))
  }
  for (let lng = 0; lng < 180; lng += 30) {
    const pts = []
    for (let a = 0; a < 360; a += 4) {
      pts.push(
        new Vector3(Math.cos(a * DEG) * Math.sin(lng * DEG), Math.sin(a * DEG), Math.cos(a * DEG) * Math.cos(lng * DEG)).multiplyScalar(1.002),
      )
    }
    globe.add(new LineLoop(new BufferGeometry().setFromPoints(pts), gridMaterial))
  }

  const pinMaterial = new MeshBasicMaterial({ color: '#1F7FE0' })
  pins = props.places.map((place, index) => {
    const pos = toVector(place.lat, place.lng, 1.01)
    const head = new Mesh(new SphereGeometry(index === 0 ? 0.022 : 0.018, 16, 12), pinMaterial)
    head.position.copy(pos)
    const ringMaterial = new MeshBasicMaterial({ color: '#6CB6FF', transparent: true, side: DoubleSide, depthWrite: false })
    const ring = new Mesh(new RingGeometry(0.03, 0.038, 40), ringMaterial)
    ring.position.copy(pos)
    ring.lookAt(pos.clone().multiplyScalar(2))
    globe.add(head, ring)
    return { pos, head, ring, ringMaterial, phase: index * 0.5 }
  })

  orbit = new Group()
  const orbitMaterial = new MeshBasicMaterial({ color: '#1F7FE0', transparent: true, opacity: 0.45 })
  orbit.add(new Mesh(new TorusGeometry(1.32, 0.0035, 6, 160), orbitMaterial))
  const sat = new Mesh(new SphereGeometry(0.03, 16, 12), new MeshBasicMaterial({ color: '#6CB6FF' }))
  sat.position.set(1.32, 0, 0)
  orbit.add(sat)
  orbit.rotation.set(1.15, 0.35, 0)
  scene.add(orbit)

  homeQuat = facing(toVector(-6.55, 107.3))
  rot.copy(homeQuat)
  globe.quaternion.copy(homeQuat)
  applyTheme()
}

function facing(point) {
  const q = new Quaternion().setFromUnitVectors(point.clone().normalize(), new Vector3(0, 0, 1))
  return q.premultiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), 14 * DEG))
}

function resize() {
  if (!renderer || !wrapEl.value) return
  const { clientWidth: w, clientHeight: h } = wrapEl.value
  if (!w || !h) return
  renderer.setSize(w, h, false)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  renderOnce(performance.now())
}

const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const axis = new Vector3()
const step = new Quaternion()
const sway = new Quaternion()
const yAxis = new Vector3(0, 1, 0)
const tmp = new Vector3()
const inverse = new Quaternion()

function applySpin(dx, dy) {
  const angle = Math.hypot(dx, dy)
  if (angle < 1e-6) return
  axis.set(dy, dx, 0).normalize()
  step.setFromAxisAngle(axis, angle)
  rot.premultiply(step)
}

function wake() {
  lastInteraction = performance.now()
  returning = null
  if (settled) {
    rot.copy(display)
    settled = false
  }
  swayWeight = 0
  play()
}

function startReturn(now) {
  returning = { from: rot.clone(), to: homeQuat.clone(), t0: now }
  cameraTarget = CAMERA_HOME
  focusedPin.value = -1
}

function focusPin(index, now) {
  wake()
  const target = facing(pins[index].pos)
  returning = { from: rot.clone(), to: target, t0: now, focus: true }
  spin.x = spin.y = 0
  cameraTarget = CAMERA_FOCUS
  focusedPin.value = index
}

function updateMotion(now, dt) {
  if (drag) return
  if (returning) {
    const k = Math.min(1, (now - returning.t0) / (reduced ? 1 : RETURN_MS))
    rot.slerpQuaternions(returning.from, returning.to, easeInOut(k))
    if (k >= 1) {
      const wasFocus = returning.focus
      returning = null
      if (!wasFocus) settled = true
    }
    return
  }
  const speed = Math.hypot(spin.x, spin.y)
  if (speed > 0.00005) {
    applySpin(spin.x * dt * 60, spin.y * dt * 60)
    const friction = Math.pow(0.955, dt * 60)
    spin.x *= friction
    spin.y *= friction
  } else {
    spin.x = spin.y = 0
  }
  if (!settled && now - lastInteraction > IDLE_RETURN_MS && speed < 0.002) startReturn(now)
}

function updatePulses(now) {
  if (!dotGeometry) return
  const attr = dotGeometry.getAttribute('color')
  const colors = attr.array
  if (!pulses.length) return
  colors.set(dotBase)
  pulses = pulses.filter((p) => now - p.t0 < 1600)
  for (const p of pulses) {
    const progress = (now - p.t0) / 1600
    const radius = 0.04 + progress * 0.55
    const fade = 1 - progress
    for (let i = 0; i < dotKinds.length; i++) {
      const d = dotNormals[i * 3] * p.x + dotNormals[i * 3 + 1] * p.y + dotNormals[i * 3 + 2] * p.z
      if (d < 0.8) continue
      const ang = Math.acos(Math.min(1, d))
      const front = Math.exp(-(((ang - radius) / 0.035) ** 2))
      const core = Math.exp(-((ang / 0.05) ** 2)) * (1 - progress)
      const w = Math.min(1, (front * 0.9 + core) * fade)
      if (w < 0.02) continue
      const o = i * 3
      colors[o] += (sparkColor.r - colors[o]) * w
      colors[o + 1] += (sparkColor.g - colors[o + 1]) * w
      colors[o + 2] += (sparkColor.b - colors[o + 2]) * w
    }
  }
  attr.needsUpdate = true
}

function updateRipples(now) {
  ripples = ripples.filter((r) => {
    const k = (now - r.t0 - r.delay) / 1100
    if (k < 0) {
      r.mesh.visible = false
      return true
    }
    if (k >= 1) {
      globe.remove(r.mesh)
      r.mesh.geometry.dispose()
      r.mesh.material.dispose()
      return false
    }
    r.mesh.visible = true
    const s = 1 + easeInOut(k) * r.size
    r.mesh.scale.set(s, s, s)
    r.mesh.material.opacity = (1 - k) * r.alpha
    return true
  })
}

function spawnRipple(point, land, now) {
  const normal = point.clone().normalize()
  const count = land ? 3 : 2
  for (let i = 0; i < count; i++) {
    const mesh = new Mesh(
      new RingGeometry(0.018, 0.026, 48),
      new MeshBasicMaterial({ color: i === 0 ? '#9FD1FF' : '#4DA3FF', transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }),
    )
    mesh.position.copy(normal.clone().multiplyScalar(1.012))
    mesh.lookAt(normal.clone().multiplyScalar(2))
    mesh.visible = false
    globe.add(mesh)
    ripples.push({ mesh, t0: now, delay: i * 180, size: land ? 9 + i * 3 : 6, alpha: land ? 0.95 : 0.6 })
  }
  if (land) pulses.push({ x: normal.x, y: normal.y, z: normal.z, t0: now })
}

function renderOnce(time = performance.now()) {
  if (!renderer) return
  const dt = Math.min(0.05, lastTime ? (time - lastTime) / 1000 : 0.016)
  lastTime = time
  const secs = (time - start) / 1000

  updateMotion(time, dt)
  if (settled && !drag) swayWeight = Math.min(1, swayWeight + dt * 0.8)
  const swayAngle = reduced ? 0 : Math.sin(secs * 0.35) * 0.18 * (settled ? swayWeight : 0)
  sway.setFromAxisAngle(yAxis, swayAngle)
  display.copy(rot).premultiply(sway)
  globe.quaternion.copy(display)

  camera.position.z += (cameraTarget - camera.position.z) * Math.min(1, dt * 4)

  for (const [index, pin] of pins.entries()) {
    const k = ((secs * 0.7 + pin.phase) % 1 + 1) % 1
    const s = 1 + k * (focusedPin.value === index ? 3.6 : 2.6)
    pin.ring.scale.set(s, s, s)
    pin.ringMaterial.opacity = reduced ? 0.6 : 0.85 * (1 - k)
  }

  updatePulses(time)
  updateRipples(time)
  if (orbit && !reduced) orbit.rotation.z = secs * 0.35
  renderer.render(scene, camera)

  if (wrapEl.value) {
    const w = wrapEl.value.clientWidth
    const h = wrapEl.value.clientHeight
    labels.value = pins.map((pin, index) => {
      tmp.copy(pin.pos).applyQuaternion(display)
      const front = tmp.z > 0.15
      tmp.project(camera)
      return {
        name: props.places[index].name,
        x: (tmp.x * 0.5 + 0.5) * w,
        y: (-tmp.y * 0.5 + 0.5) * h,
        show: front,
        side: index === 0 ? 'left' : 'right',
        active: focusedPin.value === index,
      }
    })
    if (tapLabel.value) {
      tmp.copy(tapLabel.value.local).applyQuaternion(display)
      const front = tmp.z > 0.1
      tmp.project(camera)
      tapLabel.value = { ...tapLabel.value, x: (tmp.x * 0.5 + 0.5) * w, y: (-tmp.y * 0.5 + 0.5) * h, show: front }
    }
  }
}

function busy() {
  return !!(drag || returning || pulses.length || ripples.length || Math.hypot(spin.x, spin.y) > 0.00005 || Math.abs(camera.position.z - cameraTarget) > 0.002 || !settled)
}

function loop(time) {
  frame = 0
  if (!visible) return
  renderOnce(time)
  if (!reduced || busy()) frame = requestAnimationFrame(loop)
}

function play() {
  if (!frame && visible) frame = requestAnimationFrame(loop)
}

const raycaster = new Raycaster()
const ndc = new Vector2()
const sphere = new Sphere(new Vector3(), 1)

function hitTest(clientX, clientY) {
  const rect = wrapEl.value.getBoundingClientRect()
  ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1)
  raycaster.setFromCamera(ndc, camera)
  const hit = raycaster.ray.intersectSphere(sphere, new Vector3())
  if (!hit) return null
  inverse.copy(display).invert()
  return hit.applyQuaternion(inverse)
}

function onTap(clientX, clientY) {
  const local = hitTest(clientX, clientY)
  if (!local) return
  const now = performance.now()
  const pinIndex = pins.findIndex((pin) => pin.pos.clone().normalize().dot(local.clone().normalize()) > Math.cos(2.2 * DEG))
  if (pinIndex >= 0) {
    focusPin(pinIndex, now)
    spawnRipple(local, true, now)
    return
  }
  const { lat, lng } = toLatLng(local)
  const name = countryAt(lat, lng)
  wake()
  spawnRipple(local, !!name, now)
  clearTimeout(tapLabelTimer)
  tapLabel.value = {
    key: now,
    local: local.clone().normalize().multiplyScalar(1.01),
    text: name || t({ id: 'Lautan', en: 'Ocean', ja: '海' }),
    sub: `${Math.abs(lat).toFixed(1)}°${lat >= 0 ? 'N' : 'S'} · ${Math.abs(lng).toFixed(1)}°${lng >= 0 ? 'E' : 'W'}`,
    land: !!name,
    x: 0,
    y: 0,
    show: false,
  }
  tapLabelTimer = setTimeout(() => (tapLabel.value = null), 2600)
}

function onPointerDown(event) {
  hint.value = false
  wake()
  spin.x = spin.y = 0
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY, t0: performance.now(), moved: false, lastT: performance.now() }
  event.currentTarget.setPointerCapture?.(event.pointerId)
}

function onPointerMove(event) {
  if (!drag || event.pointerId !== drag.id) return
  const dx = event.clientX - drag.x
  const dy = event.clientY - drag.y
  if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < TAP_SLOP) return
  drag.moved = true
  const now = performance.now()
  const size = Math.min(wrapEl.value.clientWidth, wrapEl.value.clientHeight) || 300
  const factor = 3.2 / size
  applySpin(dx * factor, dy * factor)
  const frames = Math.max(1, (now - drag.lastT) / 16.7)
  spin.x = spin.x * 0.4 + ((dx * factor) / frames) * 0.6
  spin.y = spin.y * 0.4 + ((dy * factor) / frames) * 0.6
  drag.x = event.clientX
  drag.y = event.clientY
  drag.lastT = now
  lastInteraction = now
}

function onPointerUp(event) {
  if (!drag || event.pointerId !== drag.id) return
  const wasTap = !drag.moved && performance.now() - drag.t0 < 500
  if (performance.now() - drag.lastT > 90) spin.x = spin.y = 0
  drag = null
  lastInteraction = performance.now()
  if (wasTap) onTap(event.clientX, event.clientY)
  play()
}

function onPointerCancel() {
  drag = null
  lastInteraction = performance.now()
  play()
}

onMounted(() => {
  try {
    renderer = new WebGLRenderer({ canvas: canvasEl.value, antialias: true, alpha: true, powerPreference: 'low-power' })
  } catch {
    emit('unsupported')
    return
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  build()
  start = performance.now()
  resize()
  resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(wrapEl.value)
  observer = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting
    if (visible) play()
  })
  observer.observe(wrapEl.value)
})

watch(theme, () => {
  applyTheme()
  renderOnce(performance.now())
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  clearTimeout(tapLabelTimer)
  observer?.disconnect()
  resizeObserver?.disconnect()
  scene?.traverse((obj) => {
    obj.geometry?.dispose()
    obj.material?.dispose()
  })
  glowTexture?.dispose()
  renderer?.dispose()
  renderer = null
})
</script>

<template>
  <div
    ref="wrapEl"
    class="globe"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerCancel"
  >
    <canvas ref="canvasEl" class="globe__canvas" aria-hidden="true"></canvas>
    <span
      v-for="label in labels"
      :key="label.name"
      class="globe__label mono-meta"
      :class="[`globe__label--${label.side}`, { 'is-hidden': !label.show, 'is-active': label.active }]"
      :style="{ left: `${label.x}px`, top: `${label.y}px` }"
      aria-hidden="true"
    >
      {{ label.name }}
    </span>
    <Transition name="globe-tap">
      <span
        v-if="tapLabel"
        :key="tapLabel.key"
        class="globe__tap"
        :class="{ 'is-hidden': !tapLabel.show, 'is-sea': !tapLabel.land }"
        :style="{ left: `${tapLabel.x}px`, top: `${tapLabel.y}px` }"
        aria-live="polite"
      >
        <strong>{{ tapLabel.text }}</strong>
        <small>{{ tapLabel.sub }}</small>
      </span>
    </Transition>
    <span class="globe__hint mono-meta" :class="{ 'is-gone': !hint }" aria-hidden="true">
      {{ t({ id: 'Geser untuk memutar · ketuk peta', en: 'Drag to spin · tap the map', ja: 'ドラッグで回転・地図をタップ' }) }}
    </span>
  </div>
</template>

<style scoped>
.globe {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 260px;
  overflow: hidden;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  background:
    radial-gradient(circle at 50% 120%, color-mix(in srgb, var(--color-primary) 14%, transparent), transparent 60%),
    var(--color-surface);
}

.globe:active {
  cursor: grabbing;
}

.globe__canvas {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

.globe__label {
  position: absolute;
  padding: 0.2rem 0.5rem;
  border: 1px solid var(--color-rule);
  border-radius: 999px;
  background: color-mix(in srgb, var(--color-surface) 88%, transparent);
  color: var(--color-text);
  font-size: 0.62rem;
  white-space: nowrap;
  pointer-events: none;
  transition: opacity 0.3s ease, background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

.globe__label.is-active {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: #fff;
}

.globe__label--left {
  transform: translate(calc(-100% - 12px), -150%);
}

.globe__label--right {
  transform: translate(12px, 30%);
}

.globe__label.is-hidden,
.globe__tap.is-hidden {
  opacity: 0;
}

.globe__tap {
  position: absolute;
  display: grid;
  gap: 1px;
  padding: 0.35rem 0.65rem 0.4rem;
  border: 1px solid color-mix(in srgb, var(--color-primary) 55%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--color-surface) 92%, transparent);
  box-shadow: 0 10px 24px -12px rgba(0, 0, 0, 0.6);
  transform: translate(-50%, calc(-100% - 14px));
  pointer-events: none;
  white-space: nowrap;
  transition: opacity 0.25s ease;
}

.globe__tap::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -5px;
  width: 8px;
  height: 8px;
  border-right: 1px solid color-mix(in srgb, var(--color-primary) 55%, transparent);
  border-bottom: 1px solid color-mix(in srgb, var(--color-primary) 55%, transparent);
  background: inherit;
  transform: translateX(-50%) rotate(45deg);
}

.globe__tap strong {
  font-family: var(--font-heading);
  font-size: 0.82rem;
  color: var(--color-text);
}

.globe__tap small {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.04em;
  color: var(--color-text-soft);
}

.globe__tap.is-sea {
  border-color: var(--color-rule);
}

.globe-tap-enter-active {
  animation: globe-pop 0.35s cubic-bezier(0.22, 1.4, 0.36, 1);
}

.globe-tap-leave-active {
  transition: opacity 0.3s ease;
}

.globe-tap-leave-to {
  opacity: 0;
}

@keyframes globe-pop {
  from {
    opacity: 0;
    scale: 0.7;
  }
}

.globe__hint {
  position: absolute;
  left: 50%;
  bottom: 0.7rem;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--color-surface) 80%, transparent);
  color: var(--color-text-soft);
  font-size: 0.6rem;
  white-space: nowrap;
  pointer-events: none;
  transform: translateX(-50%);
  transition: opacity 0.5s ease;
}

.globe__hint.is-gone {
  opacity: 0;
}
</style>
