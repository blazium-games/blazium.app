import { useEffect, useRef, useState } from "react";
import { FaDownload, FaExpand, FaPause, FaPlay, FaRotateRight } from "react-icons/fa6";
import { publicAsset } from "~/lib/publicAsset";
import css from "css/beacon-run.module.css";

const asset = (name: string) => publicAsset("beacon-run/" + name);
type TourState = { port: number; playing: boolean; finished: boolean };

export function BeaconRun() {
  const surface = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [mode, setMode] = useState<"play" | "auto" | null>(null);
  const [state, setState] = useState<TourState | null>(null);
  const [failed, setFailed] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  function send(command: string) {
    frame.current?.contentWindow?.postMessage(command, location.origin);
  }

  useEffect(() => {
    const element = surface.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onscreen = false;
    function sync() {
      const visible = onscreen && !document.hidden;
      if (visible && !reduced.matches) setMode(current => current ?? "auto");
      send(visible ? "resume" : "suspend");
    }
    function receive(event: MessageEvent) {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow ||
          event.data?.game !== "beacon-run") return;
      if (event.data.failed) return setFailed(true);
      const { port, playing, finished } = event.data;
      setState({ port, playing, finished });
      // A large download may finish after the reader has scrolled past.
      if (!onscreen || document.hidden) send("suspend");
    }
    const observer = new IntersectionObserver(([entry]) => {
      onscreen = (entry?.intersectionRatio ?? 0) >= 0.35;
      sync();
    }, { threshold: [0, 0.35] });
    observer.observe(element);
    window.addEventListener("message", receive);
    document.addEventListener("visibilitychange", sync);
    setFullscreen(document.fullscreenEnabled);
    return () => {
      observer.disconnect();
      window.removeEventListener("message", receive);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <section className={css["player"]} aria-label="Beacon Run game" id="beacon-run">
      <div ref={surface} className={css["surface"]}>
        {mode ? <iframe ref={frame} src={asset("play.html") + (mode === "auto" ? "?auto" : "")}
          title="Beacon Run, a playable tour of Blazium Engine in 2026" allowFullScreen /> :
          <img src={asset("poster.png")} loading="lazy" alt="First Light, the lighthouse at the start of Beacon Run" />}
      </div>
      <div className={css["controls"]}>
        <strong>Beacon Run {state && <span> · {state.port + 1} / 8</span>}</strong>
        {!mode && <>
          <button type="button" onClick={() => setMode("play")}>Play</button>
          <button type="button" onClick={() => setMode("auto")}><FaPlay /> Autoplay</button>
        </>}
        {mode && !state && !failed && <span role="status">Loading…</span>}
        {state && !failed && <>
          <button type="button" onClick={() => send("toggle")}>
            {state.playing ? <><FaPause /> Pause</> : <><FaPlay /> {state.finished ? "Replay" : "Autoplay"}</>}
          </button>
          <button type="button" title="Restart tour" aria-label="Restart tour" onClick={() => send("restart")}><FaRotateRight /></button>
          {fullscreen && <button type="button" title="Full screen" aria-label="Full screen"
            onClick={() => frame.current?.requestFullscreen().catch(() => setFullscreen(false))}><FaExpand /></button>}
        </>}
      </div>
      <div className={css["files"]}>
        <a href={asset("Beacon-Run-source.zip")} download><FaDownload /> Project source <small>ZIP · 373 KB</small></a>
        <a href={asset("Beacon-Run-Windows.zip")} download><FaDownload /> Windows x64 <small>ZIP · 37 MB</small></a>
      </div>
      <div className={css["info"]}>
        <a href={asset("play.html?auto")} target="_blank" rel="noopener">Open in a new tab ↗</a>
        <span>Made in Blazium 0.9.198 · <a href={asset("licenses/NOTICE.txt")}>Credits</a></span>
      </div>
    </section>
  );
}
