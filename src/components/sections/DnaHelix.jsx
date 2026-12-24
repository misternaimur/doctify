/** @format */

"use client";

import { useEffect, useState } from "react";

const RUNGS = 22;

export default function DnaHelix() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let frameId;
    let lastTime = performance.now();

    const animate = (now) => {
      const delta = (now - lastTime) / 1000;
      lastTime = now;
      setPhase((prev) => prev + delta * 1.85);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <div className="relative flex w-full items-center justify-center py-2">
      {/* Soft Emerald Ambient Glow (No Card Box) */}
      <div
        className="pointer-events-none absolute inset-0 m-auto h-72 w-72 rounded-full bg-[#007a55]/12 blur-3xl"
        aria-hidden="true"
      />

      {/* Large Open 3D DNA Helix */}
      <svg
        viewBox="0 0 340 540"
        className="relative z-10 h-[430px] w-full max-w-[440px] sm:h-[500px] lg:h-[560px]"
        fill="none"
        aria-label="Large animated 3D DNA double helix"
      >
        {Array.from({ length: RUNGS }).map((_, i) => {
          const y = 26 + i * 22.5;
          const angle = phase + i * 0.44;

          const sin = Math.sin(angle);
          const cos = Math.cos(angle);

          const amplitude = 108;
          const centerX = 170;
          const x1 = centerX + sin * amplitude;
          const x2 = centerX - sin * amplitude;

          const r1 = 7.2 + cos * 3.4;
          const r2 = 7.2 - cos * 3.4;
          const o1 = 0.45 + (cos + 1) * 0.275;
          const o2 = 0.45 + (-cos + 1) * 0.275;

          const leftInFront = cos >= 0;

          return (
            <g key={i}>
              {/* Connecting Base Pair Strand */}
              <line
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                stroke="#007a55"
                strokeOpacity={0.18 + Math.abs(sin) * 0.18}
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {leftInFront ? (
                <>
                  <circle
                    cx={x2}
                    cy={y}
                    r={Math.max(3, r2)}
                    fill="#10b981"
                    fillOpacity={o2}
                  />
                  <circle
                    cx={x1}
                    cy={y}
                    r={Math.max(3, r1)}
                    fill="#007a55"
                    fillOpacity={o1}
                  />
                </>
              ) : (
                <>
                  <circle
                    cx={x1}
                    cy={y}
                    r={Math.max(3, r1)}
                    fill="#007a55"
                    fillOpacity={o1}
                  />
                  <circle
                    cx={x2}
                    cy={y}
                    r={Math.max(3, r2)}
                    fill="#10b981"
                    fillOpacity={o2}
                  />
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
