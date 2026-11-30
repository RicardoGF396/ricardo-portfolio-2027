"use client";

import VoicePill from "./VoicePill";

/* The pill grows leftward: while it is recording it lays a track, a waveform
 * and a "slide to cancel" hint in the space beside the button, the way a
 * chat composer does. With the button at the start of the row that track had
 * nowhere to go, so its layers sat outside the tile — measured at up to 52px
 * past the left edge — and the tile clipped them into coloured slivers.
 *
 * Putting the button at the END of a full-width row gives it the whole row
 * to expand into, which is the layout the component was drawn for. */
export default function VoicePillDemo() {
  return (
    <div className="flex flex-col gap-4 p-5">
      <div>
        <div className="text-[13px] font-medium text-fg">Voice note</div>
        <div className="text-[12px] text-muted">
          Tap to record, tap again to stop. Hold and slide left to cancel.
        </div>
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-[12px] text-muted">Tap me</span>
        <VoicePill accentColor="#026edb" ariaLabel="Record a voice note" />
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-line pt-3">
        <span className="text-[12px] text-muted">Rounded, red accent</span>
        <VoicePill
          shape="rounded"
          accentColor="#e5484d"
          ariaLabel="Record a reply"
        />
      </div>
    </div>
  );
}
