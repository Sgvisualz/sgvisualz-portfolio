"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

const IMAGES = ["/sam1.jpg", "/sam2.jpg", "/sam3.jpg", "/sam4.jpg", "/sam5.jpg"];

export function PhotoTunnel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const layersRef = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const depth = 260;
      const total = layersRef.current.length;

      layersRef.current.forEach((layer, i) => {
        gsap.set(layer, {
          z: -i * depth,
          xPercent: -50,
          yPercent: -50,
          rotateX: -8,
        });

        gsap.fromTo(
          layer,
          { z: -i * depth },
          {
            z: 600,
            duration: 7,
            ease: "none",
            repeat: -1,
            modifiers: {
              z: (zValue) => {
                let z = parseFloat(zValue);
                const range = depth * total;
                if (z > 600) z -= range + depth;
                return `${z}`;
              },
            },
          }
        );
      });

      gsap.to(containerRef.current, {
        rotateX: -6,
        rotateY: 6,
        duration: 8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="tunnel-wrapper">
      <div ref={containerRef} className="tunnel-frame">
        <div className="tunnel-3d">
          {IMAGES.map((src, i) => (
            <div
              key={i}
              ref={(el) => el && (layersRef.current[i] = el)}
              className="tunnel-layer"
            >
              <Image src={src} alt="" fill sizes="100%" />
            </div>
          ))}
        </div>

        <div className="tunnel-glow" />
        <div className="tunnel-noise" />

        <div className="tunnel-label">
          <span className="tunnel-label-dot" />
          Immersive Visual Tunnel
        </div>
      </div>
    </div>
  );
}
