import { useEffect, useRef, useState } from "react";
import "./App.css";

const STREAMS = [
  "https://player.brownrice.com/b755e03e-9e48-4b2e-954c-5dd3b929e166",
  "https://player.brownrice.com/b1718c30-5eeb-4edd-84fb-cb2464735fc0",
];

const INTERVAL_MS = 30000; // 30 seconds

export default function App() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const iframeRef = useRef(null);

  // Auto-switch logic
  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % STREAMS.length);
    }, INTERVAL_MS);

    return () => clearInterval(timer);
  }, [paused]);

  // Fade effect on switch
  useEffect(() => {
    if (!iframeRef.current) return;

    iframeRef.current.style.opacity = 0;

    const t = setTimeout(() => {
      iframeRef.current.style.opacity = 1;
    }, 300);

    return () => clearTimeout(t);
  }, [index]);

  return (
    <div className="app">
      <iframe
        ref={iframeRef}
        key={STREAMS[index]} // forces reload cleanly
        src={STREAMS[index]}
        allow="autoplay; fullscreen"
        allowFullScreen
        title="Live Stream"
      />

      <div className="controls">
        <button onClick={() => setIndex((i) => (i + 1) % STREAMS.length)}>
          Next
        </button>
        <button onClick={() => setPaused((p) => !p)}>
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
    </div>
  );
}
