import { useRef, useEffect, useId } from 'react'

function smoothStep(a: number, b: number, t: number) {
  const x = Math.max(0, Math.min(1, (t - a) / (b - a)))
  return x * x * (3 - 2 * x)
}

function roundedRectSDF(x: number, y: number, w: number, h: number, r: number) {
  const qx = Math.abs(x) - w + r
  const qy = Math.abs(y) - h + r
  return Math.min(Math.max(qx, qy), 0) + Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - r
}

interface LiquidGlassProps {
  children: React.ReactNode
  width?: number
  height?: number
  className?: string
}

export default function LiquidGlass({ children, width = 260, height = 100, className = '' }: LiquidGlassProps) {
  const id = useId().replace(/[:.]/g, '-')
  const filterId = `lg-filter-${id}`
  const mapId = `lg-map-${id}`
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const feImageRef = useRef<SVGFEImageElement>(null)
  const feDisplacementRef = useRef<SVGFEDisplacementMapElement>(null)
  const frameRef = useRef(0)
  const dpr = Math.min(window.devicePixelRatio || 1, 2)

  useEffect(() => {
    const cvs = canvasRef.current
    const img = feImageRef.current
    const disp = feDisplacementRef.current
    if (!cvs || !img || !disp) return

    const w = Math.round(width * dpr)
    const h = Math.round(height * dpr)
    cvs.width = w
    cvs.height = h
    const ctx = cvs.getContext('2d')!
    const data = new Uint8ClampedArray(w * h * 4)

    let running = true

    function render() {
      if (!running) return
      frameRef.current = requestAnimationFrame(render)

      const cnv = cvs!
      const imgEl = img!
      const dispEl = disp!
      const rawValues = new Float32Array(w * h * 2)
      let maxScale = 0
      let idx = 0

      for (let i = 0; i < data.length; i += 4) {
        const px = (i / 4) % w
        const py = Math.floor(i / 4 / w)
        const ux = px / w
        const uy = py / h

        const ix = ux - 0.5
        const iy = uy - 0.5
        const dist = roundedRectSDF(ix, iy, 0.35, 0.12, 0.4)
        const displacement = smoothStep(0.8, 0, dist - 0.12)
        const scaled = smoothStep(0, 1, displacement)

        const dx = ix * scaled * w - px
        const dy = iy * scaled * h - py

        maxScale = Math.max(maxScale, Math.abs(dx), Math.abs(dy))
        rawValues[idx++] = dx
        rawValues[idx++] = dy
      }

      maxScale *= 0.5
      const safeScale = Math.max(maxScale, 1)
      idx = 0

      for (let i = 0; i < data.length; i += 4) {
        const r = rawValues[idx++] / (safeScale * 2) + 0.5
        const g = rawValues[idx++] / (safeScale * 2) + 0.5
        data[i] = r * 255
        data[i + 1] = g * 255
        data[i + 2] = 0
        data[i + 3] = 255
      }

      ctx.putImageData(new ImageData(data, w, h), 0, 0)
      imgEl.setAttributeNS('http://www.w3.org/1999/xlink', 'href', cnv.toDataURL())
      dispEl.setAttribute('scale', String((safeScale * 2) / dpr))
    }

    render()

    return () => {
      running = false
      cancelAnimationFrame(frameRef.current)
    }
  }, [width, height, dpr])

  return (
    <>
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id={filterId} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"
            x="0" y="0" width={width} height={height}>
            <feImage ref={feImageRef} id={mapId} result="map" width={width} height={height} />
            <feDisplacementMap ref={feDisplacementRef} in="SourceGraphic" in2="map"
              xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <canvas ref={canvasRef} className="hidden" />
      <div
        className={`relative overflow-hidden rounded-2xl ${className}`}
        style={{
          width,
          height,
          backdropFilter: `url(#${filterId}) contrast(1.05) brightness(1.1) saturate(1.05)`,
          WebkitBackdropFilter: `url(#${filterId}) contrast(1.05) brightness(1.1) saturate(1.05)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl" />
        <div className="absolute inset-0 rounded-2xl shadow-[inset_0_-8px_20px_rgba(0,0,0,0.2),0_4px_12px_rgba(0,0,0,0.3)]" />
        <div className="relative z-10 flex items-center justify-center w-full h-full">
          {children}
        </div>
      </div>
    </>
  )
}
