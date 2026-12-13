import { useEffect, useRef } from "react";

export default function SpotlightCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = document.documentElement.scrollHeight;
    }

    function draw({ clientX: x, pageY: y }) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 200);
      gradient.addColorStop(0, "rgba(13, 118, 111, 0.22)");
      gradient.addColorStop(1, "rgba(12, 97, 119, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(document.body);
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", draw);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full pointer-events-none z-[49]"
      style={{ height: "100%" }}
    />
  );
}
