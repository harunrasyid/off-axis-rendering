import * as THREE from 'three'

/**
 * Off-axis asymmetric perspective for a "window" at z=0 (full width W, height H).
 * Eye at (eyeX, eyeY, eyeZ) with eyeZ > 0, scene behind the plane (negative z).
 * Based on frustum through the rectangle [-W/2,W/2] x [-H/2,H/2] on z=0.
 */
export function setOffAxisProjection(
  camera: THREE.PerspectiveCamera,
  eyeX: number,
  eyeY: number,
  eyeZ: number,
  screenWidth: number,
  screenHeight: number,
  near: number,
  far: number,
): void {
  const n = near
  const ze = Math.max(eyeZ, 0.05)

  const left = (n / ze) * (-screenWidth / 2 - eyeX)
  const right = (n / ze) * (screenWidth / 2 - eyeX)
  const bottom = (n / ze) * (-screenHeight / 2 - eyeY)
  const top = (n / ze) * (screenHeight / 2 - eyeY)

  camera.projectionMatrix.makePerspective(left, right, top, bottom, n, far)
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
}

export function restorePerspectiveProjection(
  camera: THREE.PerspectiveCamera,
  aspect: number,
  fov: number,
  near: number,
  far: number,
): void {
  camera.aspect = aspect
  camera.fov = fov
  camera.near = near
  camera.far = far
  camera.updateProjectionMatrix()
}
