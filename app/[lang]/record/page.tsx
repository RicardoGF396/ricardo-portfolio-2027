import type { Metadata } from "next";

import RecordStudio from "@/components/record/RecordStudio";

/* Not linked from anywhere and not in the sitemap: this is the stage for
 * screen-recording the lab pieces, not a page for visitors. `noindex` is the
 * part that matters — an unlinked URL still gets found, through a browser's
 * telemetry or a shared link, and this one would rank for nothing good. */
export const metadata: Metadata = {
  title: "Record",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function RecordPage() {
  return <RecordStudio />;
}
