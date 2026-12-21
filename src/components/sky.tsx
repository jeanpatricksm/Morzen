import { useEffect, useRef } from "preact/hooks";
import { startSkyClouds } from "@/lib/sky-clouds";

/** Céu da Morzen: foto + nuvens animadas em WebGL + véu escuro. Preenche o elemento pai (position: relative). */
export function Sky() {
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // nuvens animadas por cima da foto; com movimento reduzido fica só a foto
  useEffect(() => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    const host = canvas?.parentElement?.parentElement;
    if (!host || !img || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return startSkyClouds(canvas, img, host);
  }, []);

  return (
    <div className="mz-hero-bg" aria-hidden="true">
      <img ref={imgRef} src="/art/codex-sky.webp" alt="" width={1600} height={894} decoding="async" fetchPriority="high" />
      <canvas ref={canvasRef} className="mz-hero-clouds" />
      <div className="mz-hero-veil" />
      {/* refração do liquid glass (usada só onde o navegador aceita backdrop-filter com url()) */}
      <svg className="mz-glass-defs" width="0" height="0" focusable="false">
        <filter id="mz-liquid" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="7" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="26" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
    </div>
  );
}
