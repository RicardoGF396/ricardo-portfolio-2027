"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

export type DemoGroup = "Studio" | "Kibo UI" | "MagicUI" | "React Bits";

export interface Demo {
  id: string;
  name: string;
  group: DemoGroup;
  /* The layout classes this tile carries on the home grid — padding, and
   * `overflow-hidden` for the ones drawn to bleed past their edge. The
   * background is deliberately not here: the stage toolbar owns that. */
  box: string;
  Component: ComponentType;
}

const CENTERED = "grid place-items-center p-3";

/* Nothing is bundled into /record itself: each demo is its own chunk, fetched
 * the first time it is picked. Loading all forty-two up front would ship every
 * WebGL canvas on the site to a page that shows one at a time. */
const lazy = (load: () => Promise<{ default: ComponentType }>) =>
  dynamic(load, { ssr: false, loading: () => null });

export const DEMOS: Demo[] = [
  /* ── Studio — built for this site ── */
  {
    id: "voice-sheet",
    name: "Voice sheet",
    group: "Studio",
    box: "px-6 pb-4",
    Component: lazy(() => import("@/components/voice/VoiceMobileSheet")),
  },
  {
    id: "voice-chat-input",
    name: "Voice chat input",
    group: "Studio",
    box: "p-6",
    Component: lazy(() => import("@/components/voice/VoiceChatInput")),
  },
  {
    id: "transfer-card",
    name: "Transfer card",
    group: "Studio",
    box: "p-6",
    Component: lazy(() =>
      import("@/components/wave/TransferCard").then((m) => ({
        default: () => <m.default theme="light" />,
      })),
    ),
  },
  {
    id: "add-credits-card",
    name: "Add credits card",
    group: "Studio",
    box: "p-6",
    Component: lazy(() =>
      import("@/components/wave/AddCreditsCard").then((m) => ({
        default: () => <m.default theme="light" />,
      })),
    ),
  },
  {
    id: "weather-switcher",
    name: "Weather switcher",
    group: "Studio",
    box: CENTERED,
    Component: lazy(() => import("@/components/weather/WeatherDaySwitcher")),
  },
  {
    id: "focus-slider",
    name: "Focus time slider",
    group: "Studio",
    box: CENTERED,
    Component: lazy(() => import("@/components/focus/FocusTimeSlider")),
  },
  {
    id: "wallet-stack",
    name: "Wallet card stack",
    group: "Studio",
    box: CENTERED,
    Component: lazy(() => import("@/components/wallet/WalletCardStack")),
  },
  {
    id: "heart-rate",
    name: "Heart rate monitor",
    group: "Studio",
    box: CENTERED,
    Component: lazy(() => import("@/components/heart/HeartRateMonitor")),
  },
  {
    id: "logo-glow",
    name: "Logo glow",
    group: "Studio",
    box: "grid overflow-hidden py-6 pl-6",
    Component: lazy(() => import("@/components/glow/LogoGlow")),
  },
  {
    id: "event-card",
    name: "Event card",
    group: "Studio",
    box: CENTERED,
    Component: lazy(() => import("@/components/event/EventCard")),
  },
  {
    id: "invite-card",
    name: "Invite card",
    group: "Studio",
    box: CENTERED,
    Component: lazy(() => import("@/components/invite/InviteCard")),
  },
  {
    id: "chart-card",
    name: "Chart card",
    group: "Studio",
    box: CENTERED,
    Component: lazy(() => import("@/components/chart/ChartCard")),
  },

  /* ── Kibo UI — kibo-ui.com ── */
  {
    id: "credit-card",
    name: "Credit card",
    group: "Kibo UI",
    box: CENTERED,
    Component: lazy(() => import("@/components/lab/credit-card/demo")),
  },
  {
    id: "announcement",
    name: "Announcement",
    group: "Kibo UI",
    box: "px-5 py-8",
    Component: lazy(() => import("@/components/lab/announcement/demo")),
  },
  {
    id: "color-picker",
    name: "Color picker",
    group: "Kibo UI",
    box: CENTERED,
    Component: lazy(() => import("@/components/lab/color-picker/demo")),
  },
  {
    id: "pill",
    name: "Pill",
    group: "Kibo UI",
    box: "grid place-items-center p-5",
    Component: lazy(() => import("@/components/lab/pill/demo")),
  },

  /* ── MagicUI — magicui.design ── */
  {
    id: "marquee",
    name: "Marquee",
    group: "MagicUI",
    box: "overflow-hidden py-6",
    Component: lazy(() => import("@/components/lab/marquee/demo")),
  },
  {
    id: "terminal",
    name: "Terminal",
    group: "MagicUI",
    box: CENTERED,
    Component: lazy(() => import("@/components/lab/terminal/demo")),
  },
  {
    id: "bento-grid",
    name: "Bento grid",
    group: "MagicUI",
    box: "p-3",
    Component: lazy(() => import("@/components/lab/bento-grid/demo")),
  },
  {
    id: "animated-list",
    name: "Animated list",
    group: "MagicUI",
    box: "overflow-hidden p-3",
    Component: lazy(() => import("@/components/lab/animated-list/demo")),
  },
  {
    id: "globe",
    name: "Globe",
    group: "MagicUI",
    box: CENTERED,
    Component: lazy(() => import("@/components/lab/globe/demo")),
  },
  {
    id: "shine-border",
    name: "Shine border",
    group: "MagicUI",
    box: CENTERED,
    Component: lazy(() => import("@/components/lab/shine-border/demo")),
  },
  {
    id: "morphing-text",
    name: "Morphing text",
    group: "MagicUI",
    box: CENTERED,
    Component: lazy(() => import("@/components/lab/morphing-text/demo")),
  },

  /* ── React Bits — reactbits.dev ── */
  {
    id: "tech-text",
    name: "Tech text",
    group: "React Bits",
    box: CENTERED,
    Component: lazy(() => import("@/components/lab/tech-text/demo")),
  },
  {
    id: "ascii-text",
    name: "ASCII text",
    group: "React Bits",
    box: CENTERED,
    Component: lazy(() => import("@/components/lab/ascii-text/demo")),
  },
  {
    id: "logo-loop",
    name: "Logo loop",
    group: "React Bits",
    box: CENTERED,
    Component: lazy(() => import("@/components/lab/logo-loop/demo")),
  },
  {
    id: "star-border",
    name: "Star border",
    group: "React Bits",
    box: CENTERED,
    Component: lazy(() => import("@/components/lab/star-border/demo")),
  },
  {
    id: "dither-veil",
    name: "Dither veil",
    group: "React Bits",
    box: "overflow-hidden",
    Component: lazy(() => import("@/components/lab/dither-veil/demo")),
  },
  {
    id: "laser-flow",
    name: "Laser flow",
    group: "React Bits",
    box: "overflow-hidden",
    Component: lazy(() => import("@/components/lab/laser-flow/demo")),
  },
  {
    id: "strands",
    name: "Strands",
    group: "React Bits",
    box: "overflow-hidden",
    Component: lazy(() => import("@/components/lab/strands/demo")),
  },
  {
    id: "fluid-glass",
    name: "Fluid glass",
    group: "React Bits",
    box: "overflow-hidden",
    Component: lazy(() => import("@/components/lab/fluid-glass/demo")),
  },
  {
    id: "holo-card",
    name: "Holo card",
    group: "React Bits",
    box: "grid place-items-center",
    Component: lazy(() => import("@/components/lab/holo-card/demo")),
  },
  {
    id: "reflective-card",
    name: "Reflective card",
    group: "React Bits",
    box: CENTERED,
    Component: lazy(() => import("@/components/lab/reflective-card/demo")),
  },
  {
    id: "tilted-card",
    name: "Tilted card",
    group: "React Bits",
    box: "grid place-items-center",
    Component: lazy(() => import("@/components/lab/tilted-card/demo")),
  },
  {
    id: "glass-surface",
    name: "Glass surface",
    group: "React Bits",
    box: "overflow-hidden",
    Component: lazy(() => import("@/components/lab/glass-surface/demo")),
  },
  {
    id: "flex-carousel",
    name: "Flex carousel",
    group: "React Bits",
    box: "overflow-hidden",
    Component: lazy(() => import("@/components/lab/flex-carousel/demo")),
  },
  {
    id: "folder",
    name: "Folder",
    group: "React Bits",
    box: "grid place-items-center",
    Component: lazy(() => import("@/components/lab/folder/demo")),
  },
  {
    id: "pixel-card",
    name: "Pixel card",
    group: "React Bits",
    box: CENTERED,
    Component: lazy(() => import("@/components/lab/pixel-card/demo")),
  },
  {
    id: "click-spark",
    name: "Click spark",
    group: "React Bits",
    box: CENTERED,
    Component: lazy(() => import("@/components/lab/click-spark/demo")),
  },
  {
    id: "elastic-slider",
    name: "Elastic slider",
    group: "React Bits",
    box: "",
    Component: lazy(() => import("@/components/lab/elastic-slider/demo")),
  },
  {
    id: "voice-pill",
    name: "Voice pill",
    group: "React Bits",
    box: "overflow-hidden",
    Component: lazy(() => import("@/components/lab/voice-pill/demo")),
  },
  {
    id: "status-mark",
    name: "Status mark",
    group: "React Bits",
    box: "",
    Component: lazy(() => import("@/components/lab/status-mark/demo")),
  },
];

export const GROUPS: DemoGroup[] = [
  "Studio",
  "Kibo UI",
  "MagicUI",
  "React Bits",
];
