import { useEffect, useRef } from 'react'
import type { NormalizedLandmark } from '@mediapipe/tasks-vision'
import type { RefObject } from 'react'

type Props = {
  videoRef: RefObject<HTMLVideoElement | null>
  landmarksRef: RefObject<NormalizedLandmark[] | null>
  /** When false, video stays mounted for tracking but is visually hidden (start screen) */
  visible?: boolean
}

export function WebcamPreview({
  videoRef,
  landmarksRef,
  visible = true,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    let raf = 0

    const draw = () => {
      const video = videoRef.current
      const canvas = canvasRef.current
      const landmarks = landmarksRef.current
      if (!video || !canvas) {
        raf = requestAnimationFrame(draw)
        return
      }

      const w = video.videoWidth
      const h = video.videoHeight
      if (w && h) {
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w
          canvas.height = h
        }
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.clearRect(0, 0, w, h)
          if (landmarks && landmarks.length) {
            ctx.fillStyle = 'rgba(0, 255, 170, 0.82)'
            const r = Math.max(1.2, w * 0.003)
            for (let i = 0; i < landmarks.length; i += 1) {
              const lm = landmarks[i]
              const sx = (1 - lm.x) * w
              const sy = lm.y * h
              ctx.beginPath()
              ctx.arc(sx, sy, r, 0, Math.PI * 2)
              ctx.fill()
            }
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [videoRef, landmarksRef])

  return (
    <div
      className={
        visible ? 'webcam-preview' : 'webcam-preview webcam-preview--hidden'
      }
      aria-hidden
    >
      <video
        ref={videoRef}
        className="webcam-video"
        playsInline
        muted
        autoPlay
      />
      <canvas ref={canvasRef} className="webcam-canvas" />
    </div>
  )
}
