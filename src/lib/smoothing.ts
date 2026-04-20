import * as THREE from 'three'

/** Exponential moving average */
export function ema(prev: number, next: number, alpha: number): number {
  return prev + alpha * (next - prev)
}

/** Frame-rate independent damp toward target (Three.js) */
export function dampVec3(
  current: THREE.Vector3,
  target: THREE.Vector3,
  lambda: number,
  dt: number,
): void {
  current.x = THREE.MathUtils.damp(current.x, target.x, lambda, dt)
  current.y = THREE.MathUtils.damp(current.y, target.y, lambda, dt)
  current.z = THREE.MathUtils.damp(current.z, target.z, lambda, dt)
}

export function dampScalar(
  current: number,
  target: number,
  lambda: number,
  dt: number,
): number {
  return THREE.MathUtils.damp(current, target, lambda, dt)
}
