"use client";

import { useEffect, useState, useRef } from "react";

export default function MobileFrame({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    function updateScale() {
      const viewportWidth = window.innerWidth;
      const designWidth = 440;
      const padding = 32; // 16px each side
      const availableWidth = viewportWidth - padding;

      if (availableWidth < designWidth) {
        setScale(availableWidth / designWidth);
      } else {
        setScale(1);
      }
    }

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden">
      <div
        ref={containerRef}
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "top center",
          marginBottom: scale < 1 ? `${-(956 * (1 - scale))}px` : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}
