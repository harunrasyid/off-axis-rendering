import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import type { RefObject } from 'react'
import { Diorama } from './Diorama'
import { CameraController } from './CameraController'
import type { CameraMode, HeadPose } from '../types'

type Props = {
  poseRef: RefObject<HeadPose>
  mode: CameraMode
}

export function Scene3D({ poseRef, mode }: Props) {
  return (
    <div className="scene-wrap">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false }}
        camera={{ position: [0, 0, 5.8], fov: 50, near: 0.1, far: 80 }}
      >
        <color attach="background" args={['#070a10']} />
        <fog attach="fog" args={['#070a10', 12, 42]} />
        <Suspense fallback={null}>
          <Diorama />
        </Suspense>
        <CameraController poseRef={poseRef} mode={mode} />
      </Canvas>
    </div>
  )
}
