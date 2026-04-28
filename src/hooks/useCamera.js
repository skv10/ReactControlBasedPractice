import { useState, useRef, useCallback, useEffect } from "react";

export function useCamera() {
  const videoRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState(null);

  const open = useCallback(async (facingMode = "user") => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode },
        audio: false,
      });
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      setIsOpen(true);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const close = useCallback(() => {
    videoRef.current?.srcObject?.getTracks().forEach((track) => track.stop());
    if (videoRef.current) videoRef.current.srcObject = null;
    setIsOpen(false);
  }, []);

  const capture = useCallback((canvasRef) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    return new Promise((resolve) => canvas.toBlob(resolve));
  }, []);

  useEffect(() => {
    return () => {
      videoRef.current?.srcObject?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  return { videoRef, isOpen, error, open, close, capture };
}
