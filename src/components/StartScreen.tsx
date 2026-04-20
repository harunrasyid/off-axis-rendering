import type { TrackerStatus } from '../hooks/useFaceTracker'

type Props = {
  status: TrackerStatus
  errorMessage: string | null
  onStart: () => void
}

function friendlyError(msg: string): string {
  const lower = msg.toLowerCase()
  if (
    lower.includes('notallowederror') ||
    lower.includes('permission denied') ||
    lower.includes('denied')
  ) {
    return 'Camera permission was denied. Allow the camera in your browser settings and try again.'
  }
  if (msg.includes('NotFoundError')) {
    return 'No camera was found on this device.'
  }
  if (msg.includes('NotReadableError')) {
    return 'The camera is already in use by another application.'
  }
  return msg
}

export function StartScreen({ status, errorMessage, onStart }: Props) {
  const loading = status === 'loading'
  const failed = status === 'error'

  return (
    <div className="start-screen">
      <div className="start-card">
        <h1>Realistic 3D</h1>
        <p className="start-lead">
          Head-tracked perspective using your webcam and MediaPipe Face
          Landmarker. Your video stays in the browser — nothing is uploaded.
        </p>

        {failed && errorMessage && (
          <div className="start-error" role="alert">
            {friendlyError(errorMessage)}
          </div>
        )}

        <button
          type="button"
          className="btn-primary"
          onClick={onStart}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner" aria-hidden />
              Loading face model & camera…
            </>
          ) : failed ? (
            'Try again'
          ) : (
            'Enable camera'
          )}
        </button>

        <p className="start-hint">
          First launch downloads ~6&nbsp;MB (WASM + model). Use{' '}
          <strong>Chrome</strong> or <strong>Edge</strong> on <code>localhost</code>{' '}
          or HTTPS.
        </p>
      </div>
    </div>
  )
}
