/* eslint-disable react-hooks/immutability -- R3F: drive default PerspectiveCamera each frame */
import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import type { RefObject } from 'react'
import { dampVec3 } from '../lib/smoothing'
import {
  restorePerspectiveProjection,
  setOffAxisProjection,
} from '../lib/projection'
import type { CameraMode, HeadPose } from '../types'

type Props = {
  poseRef: RefObject<HeadPose>
  mode: CameraMode
}

const ORBIT_PAN = 2.4
const ORBIT_BASE_Z = 5.8
const ORBIT_ZOOM = 1.35
const ORBIT_LOOK_AT = new THREE.Vector3(0, 0, -2.5)
const ORBIT_FOV = 50
const ORBIT_NEAR = 0.1
const ORBIT_FAR = 80

const OFFAXIS_SCREEN_W = 3.6
const OFFAXIS_SCREEN_H = (OFFAXIS_SCREEN_W * 9) / 16
const OFFAXIS_PAN = 0.92
const OFFAXIS_BASE_Z = 0.62
const OFFAXIS_Z_SCALE = 0.22
const OFFAXIS_NEAR = 0.08
const OFFAXIS_FAR = 80

const DAMP_LAMBDA = 5.5

export function CameraController({ poseRef, mode }: Props) {
  const { camera, size } = useThree()
  const persp = camera as THREE.PerspectiveCamera

  const orbitPos = useRef(new THREE.Vector3(0, 0, ORBIT_BASE_Z))
  const offAxisPos = useRef(new THREE.Vector3(0, 0, OFFAXIS_BASE_Z))
  const orbitTarget = useRef(new THREE.Vector3())
  const offAxisTarget = useRef(new THREE.Vector3())
  const prevMode = useRef<CameraMode | null>(null)

  useFrame((_, delta) => {
    const p = poseRef.current
    const has = p.hasFace

    const tzOrbit = has
      ? ORBIT_BASE_Z - p.z * ORBIT_ZOOM
      : ORBIT_BASE_Z

    orbitTarget.current.set(
      has ? p.x * ORBIT_PAN : 0,
      has ? p.y * ORBIT_PAN : 0,
      tzOrbit,
    )

    const ox = has ? p.x * (OFFAXIS_SCREEN_W / 2) * OFFAXIS_PAN : 0
    const oy = has ? p.y * (OFFAXIS_SCREEN_H / 2) * OFFAXIS_PAN : 0
    const oz = has ? OFFAXIS_BASE_Z + p.z * OFFAXIS_Z_SCALE : OFFAXIS_BASE_Z
    offAxisTarget.current.set(ox, oy, oz)

    if (mode === 'orbit') {
      if (prevMode.current !== 'orbit') {
        restorePerspectiveProjection(
          persp,
          size.width / size.height,
          ORBIT_FOV,
          ORBIT_NEAR,
          ORBIT_FAR,
        )
      }
      dampVec3(orbitPos.current, orbitTarget.current, DAMP_LAMBDA, delta)
      persp.position.copy(orbitPos.current)
      persp.rotation.order = 'YXZ'
      persp.rotation.set(0, 0, 0)
      persp.lookAt(ORBIT_LOOK_AT)
    } else {
      if (prevMode.current !== 'offAxis') {
        persp.rotation.set(0, 0, 0)
      }
      dampVec3(offAxisPos.current, offAxisTarget.current, DAMP_LAMBDA, delta)
      persp.position.copy(offAxisPos.current)
      persp.rotation.set(0, 0, 0)
      setOffAxisProjection(
        persp,
        offAxisPos.current.x,
        offAxisPos.current.y,
        offAxisPos.current.z,
        OFFAXIS_SCREEN_W,
        OFFAXIS_SCREEN_H,
        OFFAXIS_NEAR,
        OFFAXIS_FAR,
      )
    }

    prevMode.current = mode
  })

  return null
}
