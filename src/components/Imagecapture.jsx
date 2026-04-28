import { useState, useRef, useCallback, memo } from "react";
import { useCamera } from "../hooks/useCamera";
import { downloadFile, formatFileSize } from "../utils/captureUtils";
import CameraControls from "./CameraControls";
import DownloadPanel from "./DownloadPanel";

function Imagecapture() {
  const canvasRef = useRef(null);
  const { videoRef, isOpen, error, open, close, capture } = useCamera();

  const [facingMode, setFacingMode] = useState("user");
  const [capturedImage, setCapturedImage] = useState(null);
  const [capturedImageSize, setCapturedImageSize] = useState("");
  const [fileName, setFileName] = useState("React Image");
  const [fileType, setFileType] = useState("png");

  const handleOpen = useCallback(() => open(facingMode), [open, facingMode]);

  const handleToggleFacing = useCallback(async () => {
    const next = facingMode === "user" ? "environment" : "user";
    setFacingMode(next);
    if (isOpen) {
      close();
      await open(next);
    }
  }, [facingMode, isOpen, close, open]);

  const handleCapture = useCallback(async () => {
    const blob = await capture(canvasRef);
    close();
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onload = (e) => {
      setCapturedImage(e.target.result);
      setCapturedImageSize(formatFileSize(e.total));
    };
  }, [capture, canvasRef, close]);

  const handleDownload = useCallback(
    () => downloadFile(capturedImage, `${fileName}.${fileType}`),
    [capturedImage, fileName, fileType]
  );

  return (
    <div className="App">
      <h1>React Image Capture</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <CameraControls
        isOpen={isOpen}
        facingMode={facingMode}
        onOpen={handleOpen}
        onClose={close}
        onCapture={handleCapture}
        onToggleFacing={handleToggleFacing}
      />

      <video ref={videoRef} className={isOpen ? "" : "hidden"} />

      <canvas ref={canvasRef} width="360" height="360" className="hidden" />

      {capturedImage && (
        <>
          <img src={capturedImage} alt="Captured" width="360" />
          <DownloadPanel
            imageSize={capturedImageSize}
            fileName={fileName}
            fileType={fileType}
            onFileNameChange={setFileName}
            onFileTypeChange={setFileType}
            onDownload={handleDownload}
          />
        </>
      )}
    </div>
  );
}

export default memo(Imagecapture);
