"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { DEMOS, GROUPS, type Demo } from "./demos";

/* A private stage for screen-recording the lab pieces.
 *
 * The home grid shows every component at once, at [zoom:0.75], in a 320px
 * column — right for browsing, useless for recording. Here one component gets
 * the whole screen at its own layout width, scaled up with `zoom` rather than
 * a transform: zoom re-lays the component out at the larger size, so the type
 * and the 1px borders are redrawn sharp instead of a small render stretched. */

const WIDTHS = [320, 420, 560, 720, 0] as const;
const ZOOMS = [1, 1.5, 2, 2.5, 3] as const;
/* The site's own Figma arrow, redrawn at four sizes — the recording keeps the
 * pointer the rest of the site uses, just legible. 128px is the ceiling, not a
 * taste decision: Chrome and Firefox ignore a cursor image larger than that.
 * Safari ignores SVG cursors entirely and takes the PNG, so it stays at the
 * normal size there. */
const CURSORS = [
  { label: "1x", file: "figma-cursor.svg", hotspot: 1 },
  { label: "2x", file: "figma-cursor-64.svg", hotspot: 2 },
  { label: "3x", file: "figma-cursor-96.svg", hotspot: 3 },
  { label: "4x", file: "figma-cursor-128.svg", hotspot: 4 },
] as const;

const FRAMES = {
  Fill: "",
  "16:9": "aspect-[16/9]",
  "1:1": "aspect-square",
  "9:16": "aspect-[9/16]",
  "4:5": "aspect-[4/5]",
} as const;

const SURFACES = {
  Tile: "#f5f5f7",
  White: "#ffffff",
  Dark: "#0b0b0b",
} as const;

type FrameName = keyof typeof FRAMES;
type SurfaceName = keyof typeof SURFACES;

function Seg<T extends string | number>({
  label,
  value,
  options,
  format,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  format: (option: T) => string;
  onChange: (option: T) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[11px] uppercase tracking-wide text-white/40">
        {label}
      </span>
      <div className="flex rounded-lg bg-white/[0.06] p-0.5">
        {options.map((option) => (
          <button
            key={String(option)}
            type="button"
            onClick={() => onChange(option)}
            className={`rounded-[6px] px-2 py-1 text-xs tabular-nums transition-colors ${
              option === value
                ? "bg-white text-black"
                : "text-white/60 hover:text-white"
            }`}
          >
            {format(option)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function RecordStudio() {
  const [currentId, setCurrentId] = useState(DEMOS[0].id);
  const [query, setQuery] = useState("");
  const [width, setWidth] = useState<number>(320);
  const [zoom, setZoom] = useState<number>(2);
  const [frame, setFrame] = useState<FrameName>("Fill");
  const [surface, setSurface] = useState<SurfaceName>("Tile");
  const [cursorStep, setCursorStep] = useState(2);
  const [chrome, setChrome] = useState(true);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const stageRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const current: Demo =
    DEMOS.find((demo) => demo.id === currentId) ?? DEMOS[0];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEMOS;
    return DEMOS.filter(
      (demo) =>
        demo.name.toLowerCase().includes(q) ||
        demo.group.toLowerCase().includes(q),
    );
  }, [query]);

  /* The stage covers the shell rather than replacing it — this route still
   * renders inside the site layout — so the page underneath must not scroll
   * when the wheel reaches the end of the stage. */
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  /* The real pixels the recording will capture, which is the number that
   * decides whether a crop holds up at 1080p. */
  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      setSize({ w: Math.round(w), h: Math.round(h) });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement) return;
      if (event.key === "h" || event.key === "H") setChrome((on) => !on);
      if (event.key === "Escape") setChrome(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const Demo = current.Component;

  return (
    <div className="fixed inset-0 z-[100] flex bg-[#0e0e10] text-white">
      {/* globals.css declares the arrow on <html> and hands it to everything
       * under <body> with `cursor: inherit !important`, which outranks an
       * inline style — so the bigger arrow has to be a rule, and the doubled
       * attribute selector is what gives it the specificity to land. The
       * children keep inheriting, so one declaration covers the whole stage. */}
      <style>{`[data-record-stage][data-record-stage]{cursor:url("/cursor/${CURSORS[cursorStep].file}") ${CURSORS[cursorStep].hotspot} 0,url("/cursor/figma-cursor.png") 1 0,default!important}`}</style>

      {chrome && (
        <aside className="flex w-[244px] shrink-0 flex-col border-r border-white/10">
          <div className="p-3">
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search"
              className="w-full rounded-lg bg-white/[0.06] px-3 py-2 text-sm text-white placeholder:text-white/30 focus:bg-white/[0.1] focus:outline-none"
            />
          </div>

          <nav className="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
            {GROUPS.map((group) => {
              const items = results.filter((demo) => demo.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="mb-3">
                  <p className="px-2 py-1 text-[11px] uppercase tracking-wide text-white/35">
                    {group}
                  </p>
                  {items.map((demo) => (
                    <button
                      key={demo.id}
                      type="button"
                      onClick={() => setCurrentId(demo.id)}
                      className={`block w-full rounded-lg px-2 py-1.5 text-left text-sm transition-colors ${
                        demo.id === currentId
                          ? "bg-white text-black"
                          : "text-white/70 hover:bg-white/[0.07] hover:text-white"
                      }`}
                    >
                      {demo.name}
                    </button>
                  ))}
                </div>
              );
            })}
            {results.length === 0 && (
              <p className="px-2 py-4 text-sm text-white/40">Nothing matches.</p>
            )}
          </nav>

          <p className="border-t border-white/10 px-4 py-3 text-[11px] text-white/35">
            {DEMOS.length} components · H hides this
          </p>
        </aside>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {chrome && (
          <header className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/10 px-4 py-2.5">
            <span className="text-sm font-medium">{current.name}</span>

            <Seg
              label="Width"
              value={width}
              options={WIDTHS}
              format={(w) => (w === 0 ? "Fill" : String(w))}
              onChange={setWidth}
            />
            <Seg
              label="Zoom"
              value={zoom}
              options={ZOOMS}
              format={(z) => `${z}×`}
              onChange={setZoom}
            />
            <Seg
              label="Frame"
              value={frame}
              options={Object.keys(FRAMES) as FrameName[]}
              format={(f) => f}
              onChange={setFrame}
            />
            <Seg
              label="Back"
              value={surface}
              options={Object.keys(SURFACES) as SurfaceName[]}
              format={(s) => s}
              onChange={setSurface}
            />
            <Seg
              label="Cursor"
              value={CURSORS[cursorStep].label}
              options={CURSORS.map((entry) => entry.label)}
              format={(labelName) => labelName}
              onChange={(labelName) =>
                setCursorStep(
                  CURSORS.findIndex((entry) => entry.label === labelName),
                )
              }
            />

            <span className="ml-auto text-xs tabular-nums text-white/40">
              {size.w} × {size.h}
            </span>
          </header>
        )}

        {/* With the chrome gone the padding and the corners go too, so "hide
         * everything" on a Fill frame is an exact full-screen stage — nothing
         * in the capture but the component. */}
        <div
          className={`flex min-h-0 flex-1 items-center justify-center overflow-hidden ${chrome ? "p-6" : "p-0"}`}
        >
          <div
            ref={stageRef}
            data-record-stage=""
            style={{ backgroundColor: SURFACES[surface] }}
            className={`relative flex max-h-full max-w-full items-center justify-center overflow-hidden ${
              chrome ? "rounded-2xl" : ""
            } ${FRAMES[frame] || "h-full w-full"}`}
          >
            {/* `zoom` sits on its own wrapper so the component is laid out at
             * `width` first and scaled after: at 320 × 3 the card is drawn as
             * 960px of real layout, not a 320px render blown up. */}
            <div
              key={current.id}
              style={{ zoom }}
              className="flex items-center justify-center"
            >
              <div
                className={current.box}
                style={width ? { width } : { width: "100%" }}
              >
                <Demo />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
