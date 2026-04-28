# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Image Capture Feature

The `Imagecapture` component provides a full in-browser camera capture experience using the `MediaDevices` API.

### Features

- **Open/Close Camera** — Start and stop the device camera on demand. Camera stream is fully released on close and on component unmount.
- **Front / Rear Camera Toggle** — Switch between front (`user`) and rear (`environment`) facing camera. If the camera is already open, it restarts automatically with the new facing mode.
- **Capture Image** — Captures the current video frame onto an offscreen canvas and previews it as an image. Camera automatically closes after capture.
- **Download Image** — Download the captured image with a custom filename in `png` or `jpg` format.
- **Error Handling** — Camera permission errors are displayed in the UI.

### Project Structure

```
src/
├── hooks/
│   └── useCamera.js        # Camera logic: open, close, capture, cleanup
├── components/
│   ├── Imagecapture.jsx    # main component
│   ├── CameraControls.jsx  # Open/Close/Capture/Toggle buttons
│   └── DownloadPanel.jsx   # Filename, filetype, download action
└── utils/
    └── captureUtils.js     # downloadFile, formatFileSize helpers
```

### Usage

1. Click **Open Camera** to start the camera stream.
2. Toggle **Front Camera** checkbox to switch between front and rear camera.
3. Click **Capture Image** to take a snapshot — the camera closes automatically.
4. Preview the captured image, enter a filename, select `png` or `jpg`, and click **Download**.
