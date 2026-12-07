import * as React from 'react'

export type LensSlide = {
  title: string
  kicker?: string
  caption?: string
  image: string
  alt?: string
}

export type CurvedLensCarouselProps = {
  slides: LensSlide[]
  label?: React.ReactNode
  bend?: number
  background?: string
  ink?: string
  height?: string
  className?: string
  onChange?: (index: number) => void
  onActiveClick?: (index: number) => void
}

export function wrap(i: number, n: number): number {
  return n > 0 ? ((i % n) + n) % n : 0
}

export function offsetOf(i: number, pos: number, n: number): number {
  if (n <= 0) return 0
  return wrap(i - pos + n / 2, n) - n / 2
}

export function restFor(pos: number, velocity: number, max = 3): number {
  const throwTo = pos + Math.max(-max, Math.min(max, velocity * 0.18))
  return Math.round(throwTo)
}

export function springStep(
  pos: number,
  vel: number,
  target: number,
  dt: number,
  omega = 11,
): [number, number] {
  const a = (target - pos) * omega * omega - vel * 2 * omega
  const v = vel + a * dt
  return [pos + v * dt, v]
}

export function cardSize(w: number, h: number): [number, number] {
  const cw = w < 640 ? Math.min(w * 0.66, h * 0.5) : Math.min(w * 0.28, h * 0.61)
  return [Math.round(cw), Math.round(cw * 1.25)]
}

export function pad2(n: number): string {
  return n < 10 ? '0' + n : String(n)
}

const VERT =
  'attribute vec2 aPos;' +
  'uniform vec2 uRes;uniform vec2 uSize;uniform float uX;uniform float uBend;uniform float uVel;uniform float uIntro;uniform float uLift;' +
  'varying vec2 vUv;varying float vX;' +
  'void main(){' +
  'vec2 p=vec2(uX+(aPos.x-.5)*uSize.x,(aPos.y-.5)*uSize.y);' +
  'p.y-=(1.-uIntro)*uSize.y*.9;' +
  'vec2 n=p/(uRes*.5);' +
  'float x=clamp(n.x,-1.4,1.4);' +
  'n.y*=1.+uBend*x*x;' +
  'n.y+=uVel*.05*sin(aPos.x*3.14159)*(aPos.y-.5);' +
  'n.x*=1.-.06*uBend*x*x;n.y+=uLift;' +
  'vUv=aPos;vX=x;' +
  'gl_Position=vec4(n,0.,1.);}'

const FRAG =
  'precision highp float;' +
  'uniform sampler2D uTex;uniform vec2 uSize;uniform float uAspect;uniform float uVel;uniform float uIntro;uniform float uShift;uniform float uReady;' +
  'varying vec2 vUv;varying float vX;' +
  'float box(vec2 q,vec2 b,float r){vec2 d=abs(q)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}' +
  'void main(){' +
  'float a=uSize.x/uSize.y;vec2 uv=vUv-.5;' +
  'if(uAspect>a)uv.x*=a/uAspect;else uv.y*=uAspect/a;' +
  'uv=uv/1.12+.5;uv.x+=uShift;' +
  'float ca=(.0012+.0045*vX*vX)*(1.+abs(uVel)*1.2);' +
  'vec3 c=vec3(texture2D(uTex,uv+vec2(ca,0.)).r,texture2D(uTex,uv).g,texture2D(uTex,uv-vec2(ca,0.)).b);' +
  'c=mix(vec3(.07,.08,.11),c,uReady);' +
  'float centerFocus=exp(-vX*vX*14.);' +
  'c*=1.-.46*min(1.,vX*vX);' +
  'float d=box((vUv-.5)*uSize,uSize*.5,14.);' +
  'float rim=smoothstep(-5.,0.,d);' +
  'c+=rim*(.08+.08*centerFocus);' +
  'c+=vec3(.16,.03,.04)*rim*centerFocus;' +
  'c+=.07*smoothstep(.55,1.,vUv.y)*(1.-abs(vX));' +
  'float al=smoothstep(.75,-.75,d)*uIntro;' +
  'gl_FragColor=vec4(c*al,al);}'

const CSS =
  '.clc-root{position:relative;width:100%;isolation:isolate;outline:none;user-select:none;-webkit-user-select:none}' +
  '.clc-root:focus-visible{box-shadow:inset 0 0 0 2px var(--clc-ink)}' +
  '.clc-stage{position:relative;width:100%;height:var(--clc-stage-h);overflow:hidden}' +
  '.clc-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y;' +
  '-webkit-mask-image:linear-gradient(to right,transparent 0%,#000 7%,#000 93%,transparent 100%);' +
  'mask-image:linear-gradient(to right,transparent 0%,#000 7%,#000 93%,transparent 100%)}' +
  '.clc-canvas:active{cursor:grabbing}' +
  '.clc-bottom{position:relative;z-index:2;padding:clamp(10px,1.8vh,20px) 0 4px}' +
  '.clc-shell{margin-inline:auto;width:100%;max-width:1440px;padding:0 1.25rem;display:flex;flex-direction:column;align-items:center;text-align:center;gap:22px}' +
  '@media (min-width:640px){.clc-shell{padding:0 2rem;gap:26px}}' +
  '@media (min-width:1024px){.clc-shell{padding:0 3rem}}' +
  '.clc-copy{max-width:min(620px,100%);margin-inline:auto;color:var(--clc-ink);display:flex;flex-direction:column;align-items:center}' +
  '.clc-kicker{display:block;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#ff3b4e;margin-bottom:10px}' +
  '.clc-title{font-family:var(--clc-font);font-weight:600;font-size:clamp(26px,3.8vw,44px);line-height:1.04;letter-spacing:-.025em;margin:0;display:block;text-align:center}' +
  '.clc-ch{display:inline-block;transform:translateY(105%) rotate(5deg);opacity:0;transition:transform .85s cubic-bezier(.2,.9,.1,1),opacity .55s ease}' +
  '.clc-line{display:block;overflow:hidden;padding-bottom:.06em}' +
  '.clc-in .clc-ch{transform:none;opacity:1}' +
  '.clc-cap{display:block;margin:10px auto 0;font-size:13.5px;line-height:1.58;opacity:0;transform:translateY(10px);transition:opacity .65s ease .22s,transform .65s cubic-bezier(.2,.9,.1,1) .22s;max-width:52ch}' +
  '.clc-in .clc-cap{opacity:.74;transform:none}' +
  '.clc-ctl{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px 18px;color:var(--clc-ink);pointer-events:auto}' +
  '.clc-meta{display:flex;flex-direction:column;align-items:center;gap:7px;min-width:96px}' +
  '.clc-count{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:11px;letter-spacing:.18em;font-variant-numeric:tabular-nums;opacity:.88}' +
  '.clc-count i{font-style:normal;opacity:.45}' +
  '.clc-bar{width:104px;height:2px;border-radius:2px;background:color-mix(in srgb,var(--clc-ink) 16%,transparent);overflow:hidden}' +
  '.clc-bar>span{display:block;height:100%;width:100%;background:#ff3b4e;transform-origin:0 50%;transition:transform .7s cubic-bezier(.2,.9,.1,1)}' +
  '.clc-open{height:40px;padding:0 18px;border-radius:999px;display:inline-flex;align-items:center;gap:8px;color:var(--clc-ink);cursor:pointer;' +
  'font-family:"JetBrains Mono",ui-monospace,monospace;font-size:10px;letter-spacing:.16em;text-transform:uppercase;' +
  'background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.16);' +
  'backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);' +
  'transition:transform .3s cubic-bezier(.3,1.6,.5,1),background .25s ease,border-color .25s ease}' +
  '.clc-open:hover{transform:translateY(-2px);background:rgba(255,59,78,.14);border-color:rgba(255,59,78,.55)}' +
  '.clc-open:active{transform:scale(.96)}' +
  '.clc-open:focus-visible{outline:2px solid #ff3b4e;outline-offset:3px}' +
  '.clc-open svg{width:13px;height:13px;color:#ff3b4e}' +
  '.clc-btn{width:40px;height:40px;border-radius:999px;display:grid;place-items:center;color:var(--clc-ink);cursor:pointer;flex-shrink:0;' +
  'background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.14);' +
  'backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);' +
  'transition:transform .3s cubic-bezier(.3,1.6,.5,1),background .25s ease,border-color .25s ease}' +
  '.clc-btn:hover{transform:translateY(-2px) scale(1.05);background:rgba(255,59,78,.14);border-color:rgba(255,59,78,.55)}' +
  '.clc-btn:active{transform:scale(.94)}' +
  '.clc-btn:focus-visible{outline:2px solid #ff3b4e;outline-offset:3px}' +
  '.clc-btn svg{width:16px;height:16px}' +
  '.clc-fallback{position:absolute;left:50%;top:50%;width:min(56vw,280px);aspect-ratio:4/5;transform:translate(-50%,-50%);object-fit:cover;border-radius:14px;max-width:none}' +
  '@media (max-width:560px){.clc-ctl{max-width:340px}.clc-open{order:-1;flex-basis:100%;justify-content:center}}' +
  '@media (prefers-reduced-motion:reduce){.clc-ch,.clc-cap,.clc-bar>span,.clc-btn,.clc-open{transition:opacity .2s ease}.clc-ch{transform:none}.clc-cap{transform:none}}'

type GLState = {
  u: Record<string, WebGLUniformLocation | null>
}

function shader(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type) as WebGLShader
  gl.shaderSource(s, src)
  gl.compileShader(s)
  return s
}

function grid(segX: number, segY: number): Float32Array {
  const out: number[] = []
  for (let y = 0; y < segY; y++)
    for (let x = 0; x < segX; x++) {
      const x0 = x / segX
      const x1 = (x + 1) / segX
      const y0 = y / segY
      const y1 = (y + 1) / segY
      out.push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1)
    }
  return new Float32Array(out)
}

function Chars({ text, base }: { text: string; base: number }) {
  return (
    <>
      {text.split(' ').map((word, w, all) => (
        <React.Fragment key={w}>
          <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            {word.split('').map((ch, i) => (
              <span
                key={i}
                className="clc-ch"
                style={{
                  transitionDelay:
                    base + (all.slice(0, w).join(' ').length + i) * 20 + 'ms',
                }}
              >
                {ch}
              </span>
            ))}
          </span>
          {w < all.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </>
  )
}

function Copy({ slide, shown }: { slide: LensSlide; shown: boolean }) {
  const [on, setOn] = React.useState(false)
  React.useEffect(() => {
    if (!shown) return
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setOn(true)))
    return () => cancelAnimationFrame(id)
  }, [shown])
  return (
    <div className={'clc-copy' + (on ? ' clc-in' : '')} aria-live="polite">
      {slide.kicker ? <span className="clc-kicker">{slide.kicker}</span> : null}
      <h3 className="clc-title">
        <span className="clc-line">
          <Chars text={slide.title} base={40} />
        </span>
      </h3>
      {slide.caption ? <span className="clc-cap">{slide.caption}</span> : null}
    </div>
  )
}

export default function CurvedLensCarousel({
  slides,
  label = 'Moments Gallery',
  bend = 0.28,
  background = 'transparent',
  ink = '#f4f4f5',
  height = 'clamp(440px, 59svh, 560px)',
  className,
  onChange,
  onActiveClick,
}: CurvedLensCarouselProps) {
  const n = slides.length
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const [index, setIndex] = React.useState(0)
  const [shown, setShown] = React.useState(false)
  const [noGL, setNoGL] = React.useState(false)
  const api = React.useRef({ go: (_d: number) => {} })
  const onChangeRef = React.useRef(onChange)
  onChangeRef.current = onChange
  const onActiveClickRef = React.useRef(onActiveClick)
  onActiveClickRef.current = onActiveClick

  React.useEffect(() => {
    const canvas = canvasRef.current
    const root = rootRef.current
    const stage = stageRef.current
    if (!canvas || !root || !stage || n === 0) return
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: true, alpha: true })
    if (!gl) {
      setNoGL(true)
      setShown(true)
      return
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const prog = gl.createProgram() as WebGLProgram
    gl.attachShader(prog, shader(gl, gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, shader(gl, gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setNoGL(true)
      setShown(true)
      return
    }
    gl.useProgram(prog)
    const mesh = grid(36, 12)
    const buf = gl.createBuffer() as WebGLBuffer
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'aPos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const u: GLState['u'] = {}
    for (const k of [
      'uRes',
      'uSize',
      'uX',
      'uBend',
      'uVel',
      'uIntro',
      'uTex',
      'uAspect',
      'uShift',
      'uReady',
      'uLift',
    ]) {
      u[k] = gl.getUniformLocation(prog, k)
    }
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)

    let disposed = false
    const tex = slides.map((s) => {
      const t = gl.createTexture() as WebGLTexture
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([18, 20, 26, 255]),
      )
      for (const [p, v] of [
        [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
        [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
        [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
        [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      ]) {
        gl.texParameteri(gl.TEXTURE_2D, p, v)
      }
      const entry = { t, aspect: 0.8, ready: false }
      const img = new Image()
      if (!s.image.startsWith('data:')) img.crossOrigin = 'anonymous'
      img.decoding = 'async'
      img.onload = () => {
        if (disposed) return
        gl.bindTexture(gl.TEXTURE_2D, t)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
        entry.aspect = img.naturalWidth / img.naturalHeight
        entry.ready = true
        kick()
      }
      img.src = s.image
      return entry
    })

    let W = 1
    let H = 1
    let dpr = 1
    let cw = 1
    let ch = 1
    let gap = 1
    let pos = 0
    let vel = 0
    let target = 0
    let intro = reduced.matches ? 1 : 0
    let introStart = -1
    let dragging = false
    let dragX = 0
    let dragPos = 0
    let lastX = 0
    let lastT = 0
    let flick = 0
    let raf = 0
    let last = 0
    let visible = true
    let current = 0

    const resize = (w: number, h: number) => {
      W = Math.max(1, w)
      H = Math.max(1, h)
      dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      ;[cw, ch] = cardSize(W, H)
      gap = cw * 0.11
      gl.viewport(0, 0, canvas.width, canvas.height)
      kick()
    }

    const draw = () => {
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(u.uRes, W, H)
      gl.uniform2f(u.uSize, cw, ch)
      gl.uniform1f(u.uBend, bend)
      gl.uniform1f(u.uVel, reduced.matches ? 0 : Math.max(-1, Math.min(1, vel * 0.12)))
      gl.uniform1f(u.uLift, 0)
      const step = cw + gap
      for (let i = 0; i < n; i++) {
        const d = offsetOf(i, pos, n)
        const x = d * step
        if (Math.abs(x) > W * 0.5 + step * 1.5) continue
        const order = Math.abs(d)
        const t = Math.max(0, Math.min(1, (intro - order * 0.12) / 0.6))
        const e = 1 - Math.pow(1 - t, 3)
        gl.bindTexture(gl.TEXTURE_2D, tex[i].t)
        gl.uniform1f(u.uX, x)
        gl.uniform1f(u.uIntro, e)
        gl.uniform1f(u.uAspect, tex[i].aspect)
        gl.uniform1f(u.uReady, tex[i].ready ? 1 : 0)
        gl.uniform1f(u.uShift, Math.max(-0.05, Math.min(0.05, -d * 0.035)))
        gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 2)
      }
    }

    const frame = (now: number) => {
      raf = 0
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
      last = now
      if (intro < 1) {
        if (introStart < 0) introStart = now
        intro = Math.min(1.5, (now - introStart) / 1100)
        if (intro >= 1.5) intro = 1
      }
      if (!dragging) {
        if (reduced.matches) {
          pos = target
          vel = 0
        } else {
          ;[pos, vel] = springStep(pos, vel, target, dt)
        }
      }
      const idx = wrap(Math.round(pos), n)
      if (idx !== current) {
        current = idx
        setIndex(idx)
        onChangeRef.current?.(idx)
      }
      draw()
      const settled =
        !dragging &&
        Math.abs(target - pos) < 0.0005 &&
        Math.abs(vel) < 0.001 &&
        (intro >= 1 || reduced.matches)
      if (settled) {
        pos = target
        draw()
        last = 0
      } else if (visible) {
        raf = requestAnimationFrame(frame)
      }
    }

    function kick() {
      if (!raf && visible && !disposed) raf = requestAnimationFrame(frame)
    }

    api.current.go = (dir: number) => {
      target = Math.round(target) + dir
      kick()
    }

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      dragging = true
      dragX = lastX = e.clientX
      lastT = e.timeStamp
      dragPos = pos
      flick = 0
      canvas.style.cursor = 'grabbing'
      canvas.setPointerCapture(e.pointerId)
      kick()
    }

    const onMove = (e: PointerEvent) => {
      if (!dragging) {
        if (onActiveClickRef.current) {
          const rect = canvas.getBoundingClientRect()
          const relX = e.clientX - rect.left - rect.width * 0.5
          const relY = e.clientY - rect.top - rect.height * 0.5
          canvas.style.cursor =
            Math.abs(relX) <= cw * 0.52 && Math.abs(relY) <= ch * 0.52 ? 'pointer' : 'grab'
        }
        return
      }
      const step = cw + gap
      const p = dragPos - (e.clientX - dragX) / step
      const dts = Math.max(1, e.timeStamp - lastT) / 1000
      flick = flick * 0.6 + (-(e.clientX - lastX) / step / dts) * 0.4
      vel = flick
      lastX = e.clientX
      lastT = e.timeStamp
      pos = p
      kick()
    }

    const onUp = (e: PointerEvent) => {
      if (!dragging) return
      dragging = false
      canvas.style.cursor = 'grab'
      if (Math.abs(e.clientX - dragX) < 6) {
        const rect = canvas.getBoundingClientRect()
        const relX = e.clientX - rect.left - rect.width * 0.5
        const relY = e.clientY - rect.top - rect.height * 0.5
        const step = cw + gap
        if (Math.abs(relX) <= cw * 0.55 && Math.abs(relY) <= ch * 0.55) {
          onActiveClickRef.current?.(current)
        } else if (Math.abs(relY) <= ch * 0.72) {
          const offsetSlides = Math.round(relX / step)
          if (offsetSlides !== 0) {
            target = Math.round(target) + offsetSlides
            kick()
          }
        }
      } else {
        target = restFor(pos, flick)
        vel = flick
        kick()
      }
    }

    const onCancel = () => {
      if (!dragging) return
      dragging = false
      canvas.style.cursor = 'grab'
      target = restFor(pos, flick)
      vel = flick
      kick()
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') api.current.go(1)
      else if (e.key === 'ArrowLeft') api.current.go(-1)
      else return
      e.preventDefault()
    }

    const onMotion = () => kick()
    const onContextLost = (e: Event) => {
      e.preventDefault()
      disposed = true
      cancelAnimationFrame(raf)
      setNoGL(true)
    }

    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onCancel)
    canvas.addEventListener('webglcontextlost', onContextLost)
    root.addEventListener('keydown', onKey)
    reduced.addEventListener('change', onMotion)

    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect
      resize(r.width, r.height)
    })
    ro.observe(stage)

    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting
      if (visible) {
        setShown(true)
        kick()
      }
    })
    io.observe(root)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onCancel)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      root.removeEventListener('keydown', onKey)
      reduced.removeEventListener('change', onMotion)
      for (const t of tex) gl.deleteTexture(t.t)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
    }
  }, [n, slides, bend])

  const slide = slides[index] ?? slides[0]
  if (!slide) return null

  const vars = {
    background,
    '--clc-stage-h': height,
    '--clc-ink': ink,
    '--clc-font': "'Space Grotesk', system-ui, sans-serif",
  } as React.CSSProperties

  return (
    <div
      ref={rootRef}
      className={'clc-root' + (className ? ' ' + className : '')}
      style={vars}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={typeof label === 'string' ? label : 'Moments photo carousel'}
    >
      <style>{CSS}</style>
      <div ref={stageRef} className="clc-stage">
        <canvas ref={canvasRef} className="clc-canvas" aria-hidden="true" />
        {noGL ? <img className="clc-fallback" src={slide.image} alt={slide.alt ?? slide.title} /> : null}
      </div>

      <div className="clc-bottom">
        <div className="clc-shell">
          <Copy key={index} slide={slide} shown={shown} />
          <div className="clc-ctl">
            <button
              type="button"
              className="clc-btn"
              aria-label="Previous moment"
              onClick={() => api.current.go(-1)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>

            <div className="clc-meta">
              <span className="clc-count">
                {pad2(index + 1)} <i>/ {pad2(n)}</i>
              </span>
              <span className="clc-bar" aria-hidden="true">
                <span style={{ transform: 'scaleX(' + (index + 1) / n + ')' }} />
              </span>
            </div>

            {onActiveClick ? (
              <button
                type="button"
                className="clc-open"
                onClick={() => onActiveClick(index)}
                aria-label={`Open ${slide.title}`}
              >
                <span>Open Moment</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </button>
            ) : null}

            <button
              type="button"
              className="clc-btn"
              aria-label="Next moment"
              onClick={() => api.current.go(1)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
