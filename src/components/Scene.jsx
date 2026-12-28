/**
 * The one WebGL world behind the home page.
 *
 *  - a hall of arched AIRAA photographs on a polished floor, with the name standing in it
 *  - the same photographs then gather around the studio statement,
 *    and finally swing into the curve of the exhibition
 *  - a ribbon of bridal silk that stays with the visitor for the whole page
 *
 * Everything reads one `stage` object written by the scroll timeline.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { ease, lerp } from '../lib/timeline'
import { CENTRE_SLOT } from '../lib/composition'

const INK = new THREE.Color('#150e0d')
const FOV = 40
const FLOOR = -2.75

export const cameraStart = (mobile) => (mobile ? 11.4 : 10)

function cameraZ(p, mobile) {
  const start = cameraStart(mobile)
  if (p < 0.32) return lerp(start, 1.1, ease(0.02, 0.32, p))
  if (p < 0.52) return lerp(1.1, -4, ease(0.32, 0.52, p))
  return lerp(-4, -5.6, ease(0.52, 1, p))
}

function urlAt(photo, target) {
  const set = photo.srcSet.split(', ').map((entry) => entry.split(' '))
  return (set.find(([, w]) => parseInt(w, 10) >= target) ?? set[set.length - 1])[0]
}

function useTexture(url) {
  const [texture, setTexture] = useState(null)
  useEffect(() => {
    if (!url) return
    let live = true
    let loaded
    new THREE.TextureLoader().load(url, (t) => {
      t.anisotropy = 4
      loaded = t
      if (live) setTexture(t)
      else t.dispose()
    })
    return () => {
      live = false
      loaded?.dispose()
    }
  }, [url])
  return texture
}

/* ------------------------------------------------------------------ prints */

const printVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorld;
  varying float vDepth;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vec4 mv = viewMatrix * world;
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`

const printFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform sampler2D uNext;
  uniform float uMix;
  uniform vec2 uSize;
  uniform float uImage;
  uniform float uNextImage;
  uniform vec2 uFocus;
  uniform vec2 uNextFocus;
  uniform float uArch;
  uniform float uReveal;
  uniform float uOpacity;
  uniform float uHover;
  uniform float uMirror;
  uniform float uHall;
  uniform float uTime;
  uniform vec3 uFog;
  varying vec2 vUv;
  varying vec3 vWorld;
  varying float vDepth;

  // signed distance to an arched doorway: a box whose crown is a half circle
  float doorway(vec2 p, vec2 size, float arch) {
    float r = size.x * 0.5 * arch;
    vec2 q = abs(p) - size * 0.5;
    float box = max(q.x, q.y);
    float cy = size.y * 0.5 - r;
    if (arch < 0.01 || p.y <= cy) return box;
    vec2 c = vec2(clamp(p.x, -(size.x * 0.5 - r), size.x * 0.5 - r), cy);
    return max(length(p - c) - r, box);
  }

  // cover-fit a photograph into the card, centred on its focal point
  vec3 sampleCover(sampler2D map, float image, vec2 focus) {
    float plane = uSize.x / uSize.y;
    vec2 scale = vec2(min(plane / image, 1.0), min(image / plane, 1.0));
    vec2 centre = clamp(vec2(focus.x, 1.0 - focus.y), scale * 0.5, 1.0 - scale * 0.5);
    vec2 uv = (vUv - 0.5) * scale * (1.0 - uHover * 0.04) + centre;
    uv.x += uMirror * sin(vUv.y * 60.0 + uTime) * 0.004;
    return texture2D(map, uv).rgb;
  }

  void main() {
    vec2 p = (vUv - 0.5) * uSize;
    float d = doorway(p, uSize, uArch);
    float aa = fwidth(d);
    float inside = 1.0 - smoothstep(-aa, aa, d);
    if (inside <= 0.0) discard;

    vec3 colour = mix(sampleCover(uMap, uImage, uFocus), sampleCover(uNext, uNextImage, uNextFocus), uMix) * (1.0 + uHover * 0.1);

    // warm lamp light falling from above the centre of the hall
    float lamp = 1.0 - smoothstep(1.5, 9.0, length(vWorld.xz - vec2(0.0, 1.5)));
    float shade = mix(1.0, 0.55 + 0.45 * lamp + 0.12 * vUv.y, uHall);
    colour *= shade * mix(vec3(1.0), vec3(1.04, 0.99, 0.94), uHall);
    colour = mix(colour, uFog, smoothstep(10.0, 24.0, vDepth));

    // two fine gilt lines set into the frame
    float line = (1.0 - smoothstep(0.006, 0.006 + aa, abs(d + 0.075))) * uArch;
    colour = mix(colour, vec3(0.86, 0.69, 0.47), line * 0.75);

    // the entrance: light rises up each doorway
    float edge = uReveal * 1.15;
    float shown = 1.0 - smoothstep(edge - 0.08, edge, vUv.y);
    colour += vec3(0.95, 0.66, 0.4) * smoothstep(edge - 0.16, edge - 0.04, vUv.y) * (1.0 - step(0.999, uReveal)) * 0.6;

    float alpha = inside * shown * uOpacity;
    alpha *= mix(1.0, 0.34 * (1.0 - smoothstep(0.0, 0.55, vUv.y)), uMirror);
    gl_FragColor = vec4(colour, alpha);
  }
`

/** A place anywhere along the third set's curve: `u` counts cards from the left. */
function along(poses, u) {
  const i = Math.min(poses.length - 2, Math.max(0, Math.floor(u)))
  const [a, b, f] = [poses[i], poses[i + 1], u - i]
  const held = Math.min(1, Math.max(0, f))
  return {
    x: lerp(a.x, b.x, f),
    y: lerp(a.y, b.y, held),
    z: lerp(a.z, b.z, f),
    w: lerp(a.w, b.w, held),
    h: lerp(a.h, b.h, held),
    ry: lerp(a.ry, b.ry, held),
  }
}

/* Each print knows three places: in the hall, around the statement, in the exhibition curve. */
function Print({ item, index, stage, mobile, reflect, onSelect, poses, turn }) {
  const { faces, hall, float, arc, delay, slot, rail } = item
  const target = mobile ? (index ? 480 : 1200) : index ? 800 : 1600
  const inHall = useTexture(urlAt(faces.hall.photo, target))
  const inFloat = useTexture(urlAt((faces.float ?? faces.hall).photo, target))
  const inArc = useTexture(urlAt(faces.arc.photo, target))
  const inRail = useTexture(faces.rail ? urlAt(faces.rail.photo, target) : null)
  const shown = useRef(faces.hall)
  const group = useRef(null)
  const main = useRef(null)
  const mirror = useRef(null)
  const age = useRef(0)
  const hover = useRef(0)

  const uniforms = useMemo(() => {
    const shared = {
      uMap: { value: null },
      uNext: { value: null },
      uMix: { value: 0 },
      uSize: { value: new THREE.Vector2(1, 1) },
      uImage: { value: 1 },
      uNextImage: { value: 1 },
      uFocus: { value: new THREE.Vector2(0.5, 0.5) },
      uNextFocus: { value: new THREE.Vector2(0.5, 0.5) },
      uArch: { value: 1 },
      uReveal: { value: 0 },
      uOpacity: { value: 1 },
      uHover: { value: 0 },
      uHall: { value: 1 },
      uTime: { value: 0 },
      uFog: { value: INK },
    }
    return { main: { ...shared, uMirror: { value: 0 } }, mirror: { ...shared, uMirror: { value: 1 } } }
  }, [faces])

  useFrame(({ camera, clock }, delta) => {
    const g = group.current
    if (!inHall || !g) return
    age.current += Math.min(delta, 0.05)
    const { exit } = stage.current
    const p = stage.p
    // third movement: from the hall to the statement. Staggered, and confined to
    // 0.31–0.55 so the movements before and after it are exactly as they were.
    const lag = (index % 6) * 0.008
    const a = ease(0.31 + lag, 0.51 + lag, p)
    const b = ease(0.66, 0.9, p)
    const base = camera.position.z - cameraStart(mobile)

    // how far the visitor has turned the third set; none of it outside that movement
    const turned = slot === undefined ? 0 : (turn.pos.current - CENTRE_SLOT) * b
    const curve = slot === undefined || rail ? arc : along(poses, slot - turned)
    const onRail = rail ? along(poses, slot - turned) : null
    const slid = rail ? ease(0.9, 1, b) * Math.min(1, Math.abs(turn.pos.current - CENTRE_SLOT) * 2) : 0
    const settle = (k, v) => (onRail ? lerp(v, k === 'z' ? camera.position.z - cameraStart(mobile) + onRail.z : onRail[k], slid) : v)
    const place = (k) => settle(k, lerp(lerp(hall[k], float[k], a), curve[k], b))
    // swing away into depth on the way, so no print is lost against the lens and
    // the hall visibly opens out into the gathering
    const swing = Math.pow(Math.sin(Math.PI * a), 0.7) * 5
    const z = settle('z', lerp(lerp(hall.z, base + float.z, a) - swing, base + curve.z, b))
    const w = place('w')
    const h = place('h')
    const bob = Math.sin(clock.elapsedTime * 0.45 + index * 1.9) * 0.07 * a * (1 - b)
    g.position.set(place('x'), place('y') + bob + exit * 6.5, z)
    g.rotation.y = place('ry')

    const near = ease(0.9, 3.6, camera.position.z - z)
    // the centre portrait, once the camera has passed it, stays gone until it rises again
    // for the exhibition, instead of flashing back across the lens on its way down
    // cards that are not part of the statement leave with the hall and return for the curve
    const gone = float.y <= -8 ? Math.max(1 - ease(0.29, 0.32, p), ease(0.66, 0.7, p)) : faces.float ? 1 : Math.max(1 - ease(0.31, 0.4, p), ease(0.66, 0.76, p))
    const opacity = near * gone * (1 - ease(0.05, 0.55, exit))
    g.visible = opacity > 0.01
    if (!g.visible) return

    const u = uniforms.main
    // which photograph this card carries now, and the one it is turning into
    let from = [faces.hall, inHall]
    let to = from
    let mix = 0
    if (!faces.float) {
      if (p >= 0.5) from = to = [faces.arc, inArc]
    } else if (faces.float !== faces.hall) {
      to = [faces.float, inFloat]
      mix = ease(0.3, 0.7, a)
    } else if (faces.arc !== faces.float) {
      to = [faces.arc, inArc]
      mix = ease(0.3, 0.7, b)
    }
    if (faces.rail && slid > 0) {
      to = [faces.rail, inRail]
      mix = slid
    }
    const put = ([f, map], name, image, focus) => {
      u[name].value = map ?? inHall
      u[image].value = f.photo.w / f.photo.h
      u[focus].value.set(...f.focus)
    }
    put(from, 'uMap', 'uImage', 'uFocus')
    put(to, 'uNext', 'uNextImage', 'uNextFocus')
    u.uMix.value = mix
    shown.current = (mix > 0.5 ? to : from)[0]
    u.uSize.value.set(w, h)
    u.uReveal.value = 1 - Math.pow(1 - Math.min(1, Math.max(0, (age.current - delay) / 1.5)), 3)
    u.uOpacity.value = opacity
    u.uArch.value = 1 - b
    u.uHall.value = 1 - Math.max(a * 0.6, b)
    u.uTime.value = clock.elapsedTime
    u.uHover.value += (hover.current - u.uHover.value) * 0.1
    main.current.scale.set(w, h, 1)
    if (mirror.current) {
      mirror.current.visible = a < 0.5
      mirror.current.scale.set(w, -h, 1)
      mirror.current.position.y = 2 * (FLOOR - g.position.y)
    }
  })

  const live = (e) => stage.current.p < 0.95 && !e.nativeEvent.target.closest?.('a, button') && main.current.parent.visible

  return (
    <group ref={group} visible={false}>
      <mesh
        ref={main}
        renderOrder={2}
        onPointerOver={(e) => {
          if (!live(e)) return
          e.stopPropagation()
          hover.current = 1
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          hover.current = 0
          document.body.style.cursor = ''
        }}
        onClick={(e) => {
          if (!live(e) || e.delta > 6) return
          e.stopPropagation()
          onSelect(shown.current)
        }}
      >
        <planeGeometry />
        <shaderMaterial uniforms={uniforms.main} vertexShader={printVertex} fragmentShader={printFragment} transparent side={THREE.DoubleSide} />
      </mesh>
      {reflect && (
        <mesh ref={mirror} renderOrder={1} raycast={() => null}>
          <planeGeometry />
          <shaderMaterial uniforms={uniforms.mirror} vertexShader={printVertex} fragmentShader={printFragment} transparent depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  )
}

/* ------------------------------------------------- the name, standing in the hall */

const flat = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const letterFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uDepth;
  uniform float uSheen;
  varying vec2 vUv;
  void main() {
    float a = texture2D(uMap, vUv).a;
    if (a < 0.02) discard;
    vec3 gilt = mix(vec3(0.62, 0.42, 0.27), vec3(0.97, 0.93, 0.87), smoothstep(0.2, 0.85, vUv.y));
    gilt += vec3(0.25, 0.18, 0.1) * (1.0 - smoothstep(0.0, 0.12, abs(vUv.x + vUv.y * 0.15 - uSheen)));
    vec3 side = vec3(0.30, 0.14, 0.11);
    gl_FragColor = vec4(mix(gilt, side, uDepth), a * uOpacity);
  }
`

const LAYERS = 7

function Name({ stage, mobile }) {
  const [texture, setTexture] = useState(null)
  const group = useRef(null)
  const age = useRef(0)
  const materials = useRef([])
  const uniforms = useMemo(
    () =>
      Array.from({ length: LAYERS }, (_, i) => ({
        uMap: { value: null },
        uOpacity: { value: 0 },
        uDepth: { value: i ? 0.45 + (i / LAYERS) * 0.55 : 0 },
        uSheen: { value: -1 },
      })),
    [],
  )

  useEffect(() => {
    let live = true
    let made
    const draw = () => {
      if (!live) return
      const c = document.createElement('canvas')
      c.width = 2048
      c.height = 640
      const x = c.getContext('2d')
      x.font = '300 560px "Cormorant Garamond", Georgia, serif'
      x.textAlign = 'center'
      x.textBaseline = 'alphabetic'
      const natural = x.measureText('AIRAA').width
      x.translate(1024, 500)
      x.scale(1960 / natural, 1)
      x.fillStyle = '#fff'
      x.fillText('AIRAA', 0, 0)
      made = new THREE.CanvasTexture(c)
      made.anisotropy = 4
      setTexture(made)
    }
    document.fonts.load('300 560px "Cormorant Garamond"').then(draw, draw)
    return () => {
      live = false
      made?.dispose()
    }
  }, [])

  const width = mobile ? 4.7 : 12.6

  useFrame(({ clock }, delta) => {
    if (!texture || !group.current) return
    age.current += Math.min(delta, 0.05)
    const p = stage.p
    const enter = 1 - Math.pow(1 - Math.min(1, Math.max(0, (age.current - 0.7) / 1.8)), 4)
    const opacity = enter * (1 - ease(0.05, 0.24, p))
    group.current.visible = opacity > 0.01
    group.current.position.y = (mobile ? 3.05 : 2.75) - (1 - enter) * 1.4 + ease(0, 0.3, p) * 1.6
    materials.current.forEach((m) => {
      if (!m) return
      m.uniforms.uMap.value = texture
      m.uniforms.uOpacity.value = opacity
      // a slow band of light passes across the letters
      m.uniforms.uSheen.value = ((clock.elapsedTime * 0.16) % 2.4) - 0.6
    })
  })

  return (
    <group ref={group} position={[0, 3, -3.4]} visible={false}>
      {uniforms.map((u, i) => (
        <mesh key={i} position={[0, -i * 0.006, -i * 0.045]} renderOrder={LAYERS - i - 10}>
          <planeGeometry args={[width, (width * 640) / 2048]} />
          <shaderMaterial ref={(el) => (materials.current[i] = el)} uniforms={u} vertexShader={flat} fragmentShader={letterFragment} transparent depthWrite={false} />
        </mesh>
      ))}
    </group>
  )
}

/* -------------------------------------------------------------- floor light */

const poolFragment = /* glsl */ `
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = pow(max(0.0, 1.0 - d), 2.2);
    gl_FragColor = vec4(0.88, 0.5, 0.3, a * 0.32 * uOpacity);
  }
`

function Pool({ stage }) {
  const uniforms = useMemo(() => ({ uOpacity: { value: 0 } }), [])
  const material = useRef(null)
  useFrame((_, delta) => {
    const target = 1 - ease(0.2, 0.45, stage.current.p)
    const u = material.current.uniforms.uOpacity
    u.value = THREE.MathUtils.damp(u.value, target, 2, delta)
  })
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR - 0.01, 0]} renderOrder={0}>
      <planeGeometry args={[13, 15]} />
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={flat} fragmentShader={poolFragment} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  )
}

/* ------------------------------------------------------ the ribbon of silk */

const silkVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPage;
  uniform float uIntro;
  uniform float uSpan;
  varying vec2 vUv;
  varying float vTurn;
  void main() {
    vUv = uv;
    float u = uv.x;
    float phase = uPage * 14.0 + uTime * 0.16;
    vec3 p;
    p.x = (u - 0.5) * uSpan;
    p.y = sin(u * 5.2 + phase) * 1.5 + sin(u * 11.0 - phase * 0.7) * 0.35 - 1.5 + sin(uPage * 9.0) * 1.2;
    p.z = cos(u * 4.1 + phase * 0.8) * 1.8;
    float turn = u * 8.0 + phase * 1.3;
    float width = 0.85 * sin(u * 3.14159) * uIntro;
    p.y += cos(turn) * (uv.y - 0.5) * width;
    p.z += sin(turn) * (uv.y - 0.5) * width;
    vTurn = turn;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

const silkFragment = /* glsl */ `
  uniform float uOpacity;
  uniform float uTime;
  varying vec2 vUv;
  varying float vTurn;
  void main() {
    float face = abs(cos(vTurn));
    vec3 colour = mix(vec3(0.19, 0.04, 0.04), vec3(0.62, 0.20, 0.13), face);
    colour += vec3(0.9, 0.55, 0.38) * pow(face, 14.0) * 0.45;
    colour += 0.035 * sin(vUv.y * 180.0) * face;
    // woven gold border
    float edge = min(vUv.y, 1.0 - vUv.y);
    float zari = 1.0 - smoothstep(0.045, 0.06, edge);
    float inner = 1.0 - smoothstep(0.004, 0.012, abs(edge - 0.1));
    float glint = 0.75 + 0.25 * sin(vUv.x * 900.0 + uTime);
    colour = mix(colour, vec3(0.87, 0.68, 0.42) * (0.55 + face * 0.6) * glint, max(zari, inner));
    float fade = smoothstep(0.0, 0.12, vUv.x) * (1.0 - smoothstep(0.88, 1.0, vUv.x));
    gl_FragColor = vec4(colour, uOpacity * fade);
  }
`

function Silk({ stage, mobile }) {
  const mesh = useRef(null)
  const material = useRef(null)
  const age = useRef(0)
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uPage: { value: 0 }, uIntro: { value: 0 }, uOpacity: { value: 0 }, uSpan: { value: mobile ? 11 : 24 } }),
    [mobile],
  )
  useFrame(({ camera, clock }, delta) => {
    age.current += Math.min(delta, 0.05)
    const u = material.current.uniforms
    const { p, page } = stage.current
    u.uTime.value = clock.elapsedTime
    u.uPage.value = THREE.MathUtils.damp(u.uPage.value, page, 3, delta)
    u.uIntro.value = ease(0.4, 2.6, age.current)
    u.uOpacity.value = lerp(0.92, mobile ? 0.28 : 0.42, ease(0.3, 0.6, p))
    mesh.current.position.z = camera.position.z - cameraStart(mobile) - 3
  })
  return (
    <mesh ref={mesh} frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[1, 1, mobile ? 160 : 300, 10]} />
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={silkVertex} fragmentShader={silkFragment} transparent depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
  )
}

/* ----------------------------------------------------------- lamp-lit dust */

const moteVertex = /* glsl */ `
  uniform float uTime;
  uniform float uScale;
  attribute float seed;
  varying float vGlow;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.12 + seed * 6.0) * 0.5;
    p.x += cos(uTime * 0.09 + seed * 9.0) * 0.4;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vGlow = 0.35 + 0.65 * abs(sin(uTime * 0.4 + seed * 20.0));
    gl_PointSize = uScale * (0.02 + seed * 0.025) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`

const moteFragment = /* glsl */ `
  varying float vGlow;
  void main() {
    float a = 1.0 - smoothstep(0.1, 0.5, length(gl_PointCoord - 0.5));
    gl_FragColor = vec4(0.95, 0.72, 0.5, a * vGlow * 0.5);
  }
`

function Motes({ mobile }) {
  const points = useRef(null)
  const material = useRef(null)
  const height = useThree((s) => s.size.height * s.viewport.dpr)
  const count = mobile ? 60 : 150
  const [positions, seeds] = useMemo(() => {
    const at = new Float32Array(count * 3)
    const s = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      // golden-ratio scatter: even, and the same on every visit
      const f = (k) => (i * k) % 1
      at.set([(f(0.618034) - 0.5) * 16, (f(0.754878) - 0.5) * 9, f(0.56984) * 10 - 7], i * 3)
      s[i] = f(0.381966)
    }
    return [at, s]
  }, [count])
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uScale: { value: 900 } }), [])

  useFrame(({ camera, clock }) => {
    material.current.uniforms.uTime.value = clock.elapsedTime
    material.current.uniforms.uScale.value = height
    points.current.position.z = camera.position.z - cameraStart(mobile)
  })

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-seed" count={count} array={seeds} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={moteVertex} fragmentShader={moteFragment} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

/* ------------------------------------------------------------------ camera */

function Rig({ stage, mobile, turn }) {
  const pointer = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 }
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      document.body.style.cursor = ''
    }
  }, [])

  const started = useRef(0)
  const lift = useRef(2.6)
  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05)
    started.current += dt
    // one eased scroll position for the camera and everything it looks at, so they never
    // disagree mid-transition (stage.p; the raw value stays in stage.current.p)
    const p = (stage.p = THREE.MathUtils.damp(stage.p ?? stage.current.p, stage.current.p, 5, dt))
    // the third set follows the hand at the Exhibition's pace, and starts afresh once left
    if (p < 0.66) turn.pos.current = turn.target.current = CENTRE_SLOT
    else turn.pos.current += (turn.target.current - turn.pos.current) * (1 - Math.pow(0.91, dt * 60))
    // the first move: a slow push in as the hall lights up
    const arrive = (1 - ease(0, 3.2, started.current)) * 2.6 * (1 - ease(0, 0.1, p))
    lift.current = THREE.MathUtils.damp(lift.current, arrive, 5, dt)
    camera.position.z = cameraZ(p, mobile) + lift.current
    const calm = 1 - ease(0.6, 0.9, p)
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.current.x * 0.75 * calm, 2.4, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.current.y * -0.35 * calm, 2.4, dt)
    camera.lookAt(camera.position.x * 0.35, camera.position.y * 0.35, camera.position.z - 10)
  })
  return null
}

export default function Scene({ items, stage, mobile, paused, eventSource, onSelect, onReady, turn }) {
  const poses = useMemo(() => {
    const set = items.filter((item) => item.slot !== undefined).sort((a, b) => a.slot - b.slot)
    return set.map((item) => item.rail ?? item.arc)
  }, [items])

  return (
    <Canvas
      dpr={[1, mobile ? 1.4 : 1.75]}
      frameloop={paused ? 'never' : 'always'}
      camera={{ fov: FOV, position: [0, 0, cameraStart(mobile) + 2.6], near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      eventSource={eventSource}
      eventPrefix="client"
      onCreated={onReady}
      style={{ pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <Rig stage={stage} mobile={mobile} turn={turn} />
      <Silk stage={stage} mobile={mobile} />
      <Name stage={stage} mobile={mobile} />
      <Pool stage={stage} />
      <Motes mobile={mobile} />
      {items.map((item, i) => (
        <Print key={`${mobile}-${i}`} item={item} index={i} stage={stage} mobile={mobile} reflect={!mobile || i < 3} onSelect={onSelect} poses={poses} turn={turn} />
      ))}
    </Canvas>
  )
}
