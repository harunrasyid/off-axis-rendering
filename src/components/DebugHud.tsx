import { useEffect, useState } from 'react'
import type { RefObject } from 'react'
import type { HeadPose } from '../types'
import type { CameraMode } from '../types'

type Props = {
  poseRef: RefObject<HeadPose>
  mode: CameraMode
  onRecalibrate: () => void
}

export function DebugHud({ poseRef, mode, onRecalibrate }: Props) {
  const [pose, setPose] = useState({ x: 0, y: 0, z: 0, hasFace: false })
  const [fps, setFps] = useState(0)

  useEffect(() => {
    let raf = 0
    let frames = 0
    let lastT = performance.now()
    const tick = () => {
      const p = poseRef.current
      setPose({ x: p.x, y: p.y, z: p.z, hasFace: p.hasFace })

      frames += 1
      const now = performance.now()
      if (now - lastT >= 500) {
        setFps(Math.round((frames * 1000) / (now - lastT)))
        frames = 0
        lastT = now
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [poseRef])

  return (
    <div className="debug-hud">
      <div className="debug-row">
        <span className="debug-label">FPS</span>
        <span className="debug-value">{fps}</span>
      </div>
      <div className="debug-row">
        <span className="debug-label">Mode</span>
        <span className="debug-value">
          {mode === 'offAxis' ? 'Off-axis' : 'Orbit'}
        </span>
      </div>
      <div className="debug-row">
        <span className="debug-label">Face</span>
        <span className={pose.hasFace ? 'debug-ok' : 'debug-warn'}>
          {pose.hasFace ? 'tracked' : 'searching…'}
        </span>
      </div>
      <div className="debug-row mono">
        <span className="debug-label">x</span>
        <span>{pose.x.toFixed(3)}</span>
        <span className="debug-label">y</span>
        <span>{pose.y.toFixed(3)}</span>
        <span className="debug-label">z</span>
        <span>{pose.z.toFixed(3)}</span>
      </div>
      <button type="button" className="btn-secondary" onClick={onRecalibrate}>
        Recalibrate depth
      </button>
    </div>
  )
}
