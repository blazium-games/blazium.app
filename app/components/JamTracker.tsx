import { useEffect, useRef, useState } from "react";
import styles from "./JamTracker.module.css";

import { JAM_TRACKER } from "../lib/jam";

// This is one reviewed, cross-origin application. Markdown cannot supply a frame URL.
export function JamTracker() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    function resize(event: MessageEvent) {
      if (event.origin !== "https://cdn.blazium.online" || event.source !== frame.current?.contentWindow) return;
      const size = event.data?.height;
      if (event.data?.type === "blazium-jam-height" && Number.isFinite(size) && size > 0) {
        setHeight(Math.max(100, Math.min(6000, Math.ceil(size))));
      }
    }
    window.addEventListener("message", resize);
    setMounted(true);
    return () => window.removeEventListener("message", resize);
  }, []);
  return (
    <section id="jam-tracker" className={styles["tracker"]} aria-label="Interactive jam tracker">
      <div className={styles["bar"]}>
        <strong>Jam tracker</strong>
        <a href={JAM_TRACKER + "?rev=3"} target="_blank" rel="noopener noreferrer">Open in a new tab ↗</a>
      </div>
      {mounted && <iframe
        title="Search and filter game jam creators"
        ref={frame}
        src={JAM_TRACKER + "?embed=1&rev=3"}
        referrerPolicy="no-referrer"
        allow="autoplay 'src' https://player.twitch.tv https://www.youtube.com; fullscreen 'src' https://player.twitch.tv https://www.youtube.com; encrypted-media 'src' https://player.twitch.tv https://www.youtube.com"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        height={height}
        aria-hidden={!height}
        tabIndex={height ? 0 : -1}
      />}
      {!height && <p className={styles["fallback"]}>You can also browse the full directory below.</p>}
    </section>
  );
}
