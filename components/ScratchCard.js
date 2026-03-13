"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";

const BRUSH_RADIUS = 24;
const SCRATCH_THRESHOLD = 0.6;

export default function ScratchCard({ text, textColor, imageSrc, onComplete }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawing = useRef(false);
  const totalPixels = useRef(1);
  const [revealed, setRevealed] = useState(false);
  const [imageAspectRatio, setImageAspectRatio] = useState(null);

  const drawScratch = useCallback((ctx, x, y) => {
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, BRUSH_RADIUS, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const getCanvasPoint = useCallback((e) => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return null;
    const rect = container.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  }, []);

  const checkScratched = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparent = 0;
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] < 128) transparent++;
    }
    const ratio = transparent / (canvas.width * canvas.height);
    if (ratio >= SCRATCH_THRESHOLD) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setRevealed(true);
      onComplete();
    }
  }, [onComplete, revealed]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const fillOverlay = (ctx, w, h) => {
      ctx.fillStyle = "rgba(230, 230, 235, 0.98)";
      ctx.fillRect(0, 0, w, h);
    };

    const resize = () => {
      const w = Math.max(container.offsetWidth, 280);
      const h = Math.max(container.offsetHeight, 120);
      canvas.width = w;
      canvas.height = h;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const ctx = canvas.getContext("2d");
      fillOverlay(ctx, w, h);
      totalPixels.current = w * h;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const handlePointerDown = (e) => {
    if (revealed) return;
    e.preventDefault();
    isDrawing.current = true;
    const p = getCanvasPoint(e);
    if (p) {
      const ctx = canvasRef.current?.getContext("2d");
      drawScratch(ctx, p.x, p.y);
    }
  };

  const handlePointerMove = (e) => {
    if (!isDrawing.current || revealed) return;
    e.preventDefault();
    const p = getCanvasPoint(e);
    if (p) {
      const ctx = canvasRef.current?.getContext("2d");
      drawScratch(ctx, p.x, p.y);
      requestAnimationFrame(checkScratched);
    }
  };

  const handlePointerUp = () => {
    if (isDrawing.current) {
      isDrawing.current = false;
      checkScratched();
    }
  };

  const isImageCard = Boolean(imageSrc);

  return (
    <motion.div
      ref={containerRef}
      className={`relative w-full rounded-2xl overflow-hidden border-2 border-[#FFB6C1] shadow-xl ${
        isImageCard ? "max-w-xl min-h-[220px]" : "max-w-md min-h-[140px]"
      }`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      style={
        isImageCard && imageAspectRatio
          ? { aspectRatio: imageAspectRatio, minHeight: 240 }
          : { minHeight: isImageCard ? 240 : 140 }
      }
    >
      {/* Wish content underneath - text or image */}
      <div
        className="absolute inset-0 flex items-center justify-center p-4 text-center pointer-events-none overflow-hidden"
        style={{ color: textColor }}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt="Birthday wish"
            className="max-w-full max-h-full w-full h-full object-contain"
            onLoad={(e) => {
              const { naturalWidth, naturalHeight } = e.target;
              if (naturalWidth && naturalHeight) {
                setImageAspectRatio(naturalWidth / naturalHeight);
              }
            }}
          />
        ) : (
          <p className="font-sans text-lg font-medium leading-relaxed">{text}</p>
        )}
      </div>
      {/* Scratch overlay canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full touch-none cursor-crosshair"
        style={{ pointerEvents: revealed ? "none" : "auto" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onTouchStart={(e) => e.preventDefault()}
      />
      {revealed && (
        <motion.div
          className="absolute inset-0 bg-transparent pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </motion.div>
  );
}
