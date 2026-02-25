"use client";

import Script from "next/script";

export function SociableKitWidget({ embedId }: { embedId: string }) {
  return (
    <>
      <div className="sk-ww-google-reviews" data-embed-id={embedId} />
      <Script
        src="https://widgets.sociablekit.com/google-reviews/widget.js"
        strategy="lazyOnload"
      />
    </>
  );
}
