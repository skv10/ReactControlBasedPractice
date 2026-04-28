import { memo } from "react";

const CameraControls = memo(function CameraControls({ isOpen, facingMode, onOpen, onClose, onCapture, onToggleFacing }) {
  return (
    <div>
      {!isOpen ? (
        <button onClick={onOpen}>Open Camera</button>
      ) : (
        <>
          <button onClick={onClose}>Close Camera</button>
          <button onClick={onCapture}>Capture Image</button>
          <label>
            <input
              type="checkbox"
              checked={facingMode === "user"}
              onChange={onToggleFacing}
            />
            Front Camera
          </label>
        </>
      )}
    </div>
  );
});

export default CameraControls;
