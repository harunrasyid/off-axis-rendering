import type { CameraMode } from '../types'

type Props = {
  mode: CameraMode
  onChange: (mode: CameraMode) => void
}

export function ModeToggle({ mode, onChange }: Props) {
  return (
    <div className="mode-toggle" role="group" aria-label="Camera projection mode">
      <button
        type="button"
        className={mode === 'offAxis' ? 'mode-btn active' : 'mode-btn'}
        onClick={() => onChange('offAxis')}
      >
        Off-axis
      </button>
      <button
        type="button"
        className={mode === 'orbit' ? 'mode-btn active' : 'mode-btn'}
        onClick={() => onChange('orbit')}
      >
        Orbit
      </button>
    </div>
  )
}
