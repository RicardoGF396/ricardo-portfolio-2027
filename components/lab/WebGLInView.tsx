"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* InView, plus a hard cap on how many WebGL tiles may be alive at once.
 *
 * The home grid holds eleven demos that each take their own WebGL context:
 * the globe, the dither veil, the laser flow, the strands, the fluid glass,
 * the holo and reflective cards, the glass surface, the flex carousel, the
 * folder and the ASCII text. A browser keeps only a handful of contexts per
 * page — the usual figure is sixteen across the whole process, shared with
 * every other tab — and when that runs out it does not queue: it takes the
 * oldest context away. The component that loses it does not crash, it just
 * stops drawing, which is why the flex carousel renders an empty canvas and
 * the console fills with "no buffer is bound to enabled attribute" and
 * "cannot generate mipmaps for a zero-size texture". Lose the GPU process
 * itself and the tab goes with it.
 *
 * Plain InView already unmounts a tile once it is well off screen, but its
 * margin is generous enough that a fast scroll can have six or seven of
 * these alive at the same moment. This adds the missing piece: a fixed
 * number of seats. A tile near the viewport asks for one; if they are all
 * taken it waits, showing the same placeholder it would show off screen,
 * and takes a seat the moment one frees.
 *
 * Three seats is deliberate. Two is visible as a hole while scrolling; four
 * stops buying much, since what matters is staying far below the browser's
 * limit rather than close to it. */
const MAX_LIVE = 3;

let liveCount = 0;
const waiting = new Set<() => void>();

function takeSeat(): boolean {
  if (liveCount >= MAX_LIVE) return false;
  liveCount += 1;
  return true;
}

function freeSeat() {
  liveCount = Math.max(0, liveCount - 1);
  /* Hand the seat to whoever asked first. It re-checks for itself, so a
   * waiter that has since scrolled away simply declines it. */
  const next = waiting.values().next().value;
  if (next) {
    waiting.delete(next);
    next();
  }
}

export default function WebGLInView({
  children,
  minHeight,
  className = "",
  /* Tighter than InView's 400px on purpose: a seat held for a tile that is
   * still a screen away is a seat the tile on screen cannot have. */
  margin = "150px",
}: {
  children: ReactNode;
  /* The placeholder's height, so the masonry column does not jump when the
   * tile mounts — or when it gives its seat up again. */
  minHeight: number;
  className?: string;
  margin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    /* No IntersectionObserver: mount and let it run, rather than showing an
     * empty box forever. The cap still applies. */
    if (typeof IntersectionObserver === "undefined") {
      const id = setTimeout(() => {
        if (takeSeat()) setMounted(true);
      }, 0);
      return () => clearTimeout(id);
    }

    let near = false;
    let holding = false;

    const claim = () => {
      if (!near || holding) return;
      if (takeSeat()) {
        holding = true;
        setMounted(true);
      } else {
        waiting.add(claim);
      }
    };

    const drop = () => {
      waiting.delete(claim);
      if (!holding) return;
      holding = false;
      setMounted(false);
      freeSeat();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) claim();
        else drop();
      },
      { rootMargin: margin },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      drop();
    };
  }, [margin]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ minHeight: mounted ? undefined : minHeight }}
    >
      {mounted ? children : null}
    </div>
  );
}
