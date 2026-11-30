"use client";

import GlassSurface from "./GlassSurface";

/* Glass only shows over detail, so the demo brings its own backdrop.
 *
 * Displacement is off entirely. The component defaults to distortionScale
 * -180 with the green and blue channels offset by 10 and 20, which suits a
 * panel the size of a hero; on a 240px chip it displaces the backdrop
 * further than the panel is wide and separates the colour channels into
 * rainbow fringing. Dialling it down helped and did not cure it — the
 * fringing came back at the edges — so the refraction is gone and the panel
 * leans on blur, which is what reads as glass anyway. */
export default function GlassSurfaceDemo() {
  return (
    <div
      className="relative flex h-[240px] w-full items-center justify-center overflow-hidden rounded-2xl"
      style={{
        backgroundImage:
          "url(/work/naveo/naveo-1.png), linear-gradient(135deg, #026edb, #ff7ab8 60%, #ffb347)",
        backgroundSize: "cover",
        backgroundPosition: "60% 50%",
      }}
    >
      <GlassSurface
        width={240}
        height={110}
        borderRadius={28}
        blur={14}
        brightness={14}
        opacity={0.6}
        distortionScale={0}
        displace={0}
        redOffset={0}
        greenOffset={0}
        blueOffset={0}
      >
        {/* The backdrop under the panel is a light screenshot, so white type
         * on it needs its own contrast; the shadow does that without tinting
         * the glass itself. */}
        <div
          className="text-center text-white"
          style={{ textShadow: "0 1px 10px rgba(0,0,0,0.55), 0 0 2px rgba(0,0,0,0.4)" }}
        >
          <p className="text-[17px] font-semibold leading-tight">Naveo</p>
          <p className="mt-1 text-[12px] opacity-80">Delivery tracking, 2025</p>
        </div>
      </GlassSurface>
    </div>
  );
}
