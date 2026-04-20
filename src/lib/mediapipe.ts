import {
  FaceLandmarker,
  FilesetResolver,
  type FaceLandmarkerOptions,
} from '@mediapipe/tasks-vision'

/** Pin WASM to the installed package version for cache stability */
const TASKS_VISION_VERSION = '0.10.34'
const WASM_BASE = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${TASKS_VISION_VERSION}/wasm`

/** Official MediaPipe hosted model (float16) */
const FACE_LANDMARKER_MODEL =
  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'

let landmarkerPromise: Promise<FaceLandmarker> | null = null

export function createFaceLandmarker(): Promise<FaceLandmarker> {
  if (!landmarkerPromise) {
    landmarkerPromise = (async () => {
      const wasm = await FilesetResolver.forVisionTasks(WASM_BASE)
      const options: FaceLandmarkerOptions = {
        baseOptions: {
          modelAssetPath: FACE_LANDMARKER_MODEL,
        },
        runningMode: 'VIDEO',
        numFaces: 1,
        outputFaceBlendshapes: false,
        outputFacialTransformationMatrixes: false,
        minFaceDetectionConfidence: 0.5,
        minFacePresenceConfidence: 0.5,
        minTrackingConfidence: 0.5,
      }
      return FaceLandmarker.createFromOptions(wasm, options)
    })()
  }
  return landmarkerPromise
}

export function resetFaceLandmarkerCache(): void {
  landmarkerPromise = null
}
