import { useEffect, useRef, useState } from 'react';

export default function WorkVideos({ videos = [] }) {
  const [index, setIndex] = useState(0);
  const [hidden, setHidden] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videos.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % videos.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [videos.length]);

  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;
    node.play().catch(() => {});
  }, [index]);

  if (!videos.length || hidden) return null;

  const current = videos[index];

  return (
    <aside className="work-reel" aria-label="Workshop work videos">
      <div className="work-reel-head">
        <span>Workshop work</span>
        <button type="button" onClick={() => setHidden(true)} aria-label="Hide work videos">
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
      </div>
      <video
        ref={videoRef}
        key={current.src}
        src={current.src}
        muted
        loop
        playsInline
        preload="metadata"
        poster={current.poster}
      />
      <p>{current.label}</p>
    </aside>
  );
}
