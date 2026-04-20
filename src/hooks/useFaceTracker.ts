import { useCallback, useEffect, useRef, useState } from 'react'
import type { NormalizedLandmark } from '@mediapipe/tasks-vision'
import { createFaceLandmarker } from '../lib/mediapipe'
import { ema } from '../lib/smoothing'
import type { HeadPose } from '../types'

const NOSE_TIP = 1
const LEFT_EYE_OUTER = 33
const RIGHT_EYE_OUTER = 263

const SMOOTH_ALPHA = 0.28

function dist2D(a: NormalizedLandmark, b: NormalizedLandmark): number {
  const dx = a.x - b.x
  const dy = a.y - b.y
  return Math.hypot(dx, dy)
}

export type TrackerStatus = 'idle' | 'loading' | 'ready' | 'error'

export function useFaceTracker() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const poseRef = useRef<HeadPose>({
    x: 0,
    y: 0,
    z: 0,
    hasFace: false,
  })
  const landmarksRef = useRef<NormalizedLandmark[] | null>(null)
  const lastRawEyeDistRef = useRef(0.12)
  const baselineEyeDistRef = useRef(0.12)
  const smoothedRef = useRef({ x: 0, y: 0, z: 0 })
  const streamRef = useRef<MediaStream | null>(null)
  const rafRef = useRef<number>(0)
  const runningRef = useRef(false)

  const [status, setStatus] = useState<TrackerStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const stopLoop = useCallback(() => {
    runningRef.current = false
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
  }, [])

  const stopCamera = useCallback(() => {
    stopLoop()
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    poseRef.current = { x: 0, y: 0, z: 0, hasFace: false }
    landmarksRef.current = null
    setStatus('idle')
  }, [stopLoop])

  const recalibrate = useCallback(() => {
    baselineEyeDistRef.current = Math.max(lastRawEyeDistRef.current, 1e-4)
  }, [])

  const startCamera = useCallback(async () => {
    setErrorMessage(null)
    setStatus('loading')

    try {
      const faceLandmarker = await createFaceLandmarker()

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user',
        },
        audio: false,
      })
      streamRef.current = stream

      const video = videoRef.current
      if (!video) {
        throw new Error('Video element not mounted')
      }
      video.srcObject = stream
      await video.play()

      runningRef.current = true
      setStatus('ready')

      let framesWithFace = 0

      const loop = () => {
        if (!runningRef.current || !videoRef.current) return

        const v = videoRef.current
        const now = performance.now()
        const result = faceLandmarker.detectForVideo(v, now)
        const face = result.faceLandmarks[0]

        if (face && face.length > 263) {
          const nose = face[NOSE_TIP]
          const le = face[LEFT_EYE_OUTER]
          const re = face[RIGHT_EYE_OUTER]

          // Mirror X so pose matches mirrored webcam preview (user moves right → scene reacts right)
          const rawX = -((nose.x - 0.5) * 2)
          const rawY = -(nose.y - 0.5) * 2
          const eyeDist = dist2D(le, re)
          lastRawEyeDistRef.current = eyeDist

          framesWithFace++
          if (framesWithFace === 15) {
            baselineEyeDistRef.current = Math.max(eyeDist, 1e-4)
          }

          const base = baselineEyeDistRef.current
          const ratio = eyeDist / base
          const rawZ = Math.min(1, Math.max(-1, (ratio - 1) * 3))

          const s = smoothedRef.current
          s.x = ema(s.x, rawX, SMOOTH_ALPHA)
          s.y = ema(s.y, rawY, SMOOTH_ALPHA)
          s.z = ema(s.z, rawZ, SMOOTH_ALPHA)

          poseRef.current = {
            x: s.x,
            y: s.y,
            z: s.z,
            hasFace: true,
          }
          landmarksRef.current = face
        } else {
          poseRef.current = {
            ...poseRef.current,
            hasFace: false,
          }
          landmarksRef.current = null
        }

        rafRef.current = requestAnimationFrame(loop)
      }

      rafRef.current = requestAnimationFrame(loop)
    } catch (e) {
      const msg =
        e instanceof Error ? e.message : 'Failed to start camera or tracker'
      setErrorMessage(msg)
      setStatus('error')
      streamRef.current?.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
  }, [])

  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [stopCamera])

  return {
    videoRef,
    poseRef,
    landmarksRef,
    status,
    errorMessage,
    startCamera,
    stopCamera,
    recalibrate,
  }
}
