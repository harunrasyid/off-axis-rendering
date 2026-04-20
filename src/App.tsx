import { useState } from 'react'
import { useFaceTracker } from './hooks/useFaceTracker'
import { StartScreen } from './components/StartScreen'
import { WebcamPreview } from './components/WebcamPreview'
import { Scene3D } from './components/Scene3D'
import { ModeToggle } from './components/ModeToggle'
import { DebugHud } from './components/DebugHud'
import type { CameraMode } from './types'
import './styles.css'

function App() {
  const {
    videoRef,
    poseRef,
    landmarksRef,
    status,
    errorMessage,
    startCamera,
    recalibrate,
  } = useFaceTracker()

  const [mode, setMode] = useState<CameraMode>('offAxis')

  const ready = status === 'ready'

  return (
    <div className="app">
      <WebcamPreview
        videoRef={videoRef}
        landmarksRef={landmarksRef}
        visible={ready}
      />

      {!ready && (
        <StartScreen
          status={status}
          errorMessage={errorMessage}
          onStart={startCamera}
        />
      )}

      {ready && (
        <>
          <Scene3D poseRef={poseRef} mode={mode} />
          <ModeToggle mode={mode} onChange={setMode} />
          <DebugHud poseRef={poseRef} mode={mode} onRecalibrate={recalibrate} />
        </>
      )}
    </div>
  )
}

export default App
