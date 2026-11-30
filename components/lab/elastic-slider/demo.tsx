"use client";

import { useState } from "react";
import ElasticSlider from "./ElasticSlider";

/* The library ships this as a volume control, so `leftIcon` and `rightIcon`
 * default to two speakers. On a slider labelled "Spring stiffness" they read
 * as a mistake, so both are turned off and the track carries the meaning. */
export default function ElasticSliderDemo() {
  const [value, setValue] = useState(64);

  return (
    <div className="flex flex-col gap-4 p-5">
      <div>
        <div className="text-[13px] font-medium text-fg">Spring stiffness</div>
        <div className="text-[12px] text-muted">
          Drag past either end. The track stretches and snaps back.
        </div>
      </div>
      <ElasticSlider
        value={value}
        onChange={setValue}
        ariaLabel="Spring stiffness"
        rangeColor="#026edb"
        valuePosition="top"
        leftIcon={null}
        rightIcon={null}
      />
      <div className="flex flex-col gap-2 border-t border-line pt-3">
        <div className="text-[12px] text-muted">Stepped, no value label</div>
        <ElasticSlider
          defaultValue={40}
          isStepped
          stepSize={10}
          valuePosition="none"
          rangeColor="#026edb"
          ariaLabel="Stepped example"
          leftIcon={null}
          rightIcon={null}
        />
      </div>
    </div>
  );
}
