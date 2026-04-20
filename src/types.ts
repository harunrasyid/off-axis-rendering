/** Normalized head position: x/y in roughly [-1, 1], z depth cue from eye separation */
export type HeadPose = {
  x: number
  y: number
  z: number
  hasFace: boolean
}

export type CameraMode = 'orbit' | 'offAxis'
