# Realistic 3D — head-tracked camera

React + Vite + TypeScript app that drives a Three.js scene with **MediaPipe Face Landmarker** on your webcam. Two projection modes:

- **Off-axis** — asymmetric frustum (“window into a diorama”) for strong parallax.
- **Orbit** — standard perspective camera orbited by head position and depth.

All processing runs in the browser; video is not uploaded.

## Requirements

- **Chrome** or **Edge** (recommended) with WebGL2
- **HTTPS** or **`http://localhost`** (camera API requirement)
- Webcam permission when prompted

## Setup

```bash
npm install
npm run dev
```

Open the URL shown (usually `http://localhost:5173`).

The first run downloads MediaPipe WASM and the face landmarker model (~6 MB total) from the network.

## Scripts

| Command       | Description           |
| ------------- | --------------------- |
| `npm run dev` | Start dev server      |
| `npm run build` | Production build    |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint          |

## Usage

1. Click **Enable camera** and allow access.
2. Wait for the model to load (spinner on the button).
3. Move your head: the 3D view should follow with parallax.
4. Switch **Off-axis** / **Orbit** from the top control.
5. Use **Recalibrate depth** if depth response feels wrong (re-baselines eye distance).

## Troubleshooting

- **Camera denied** — Re-allow the camera in the browser site settings, then refresh.
- **No face / “searching”** — Improve lighting; face the camera; remove glasses glare if tracking fails.
- **Slow FPS** — Close other heavy tabs; MediaPipe runs on CPU/GPU depending on environment.

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript  
- [Three.js](https://threejs.org/) + [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/) + [Drei](https://github.com/pmndrs/drei)  
- [MediaPipe Tasks Vision](https://developers.google.com/mediapipe/solutions/vision/face_landmarker) (`FaceLandmarker`, VIDEO mode)
