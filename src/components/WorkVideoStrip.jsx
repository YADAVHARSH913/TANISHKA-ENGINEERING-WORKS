export default function WorkVideoStrip({ videos = [] }) {
  if (!videos.length) return null;

  return (
    <section className="work-strip" aria-label="Workshop work videos">
      <div className="container">
        <div className="work-strip-head">
          <span className="section-tag">On The Floor</span>
          <h2>Work videos</h2>
        </div>
        <div className="work-strip-row">
          {videos.map((video) => (
            <figure key={video.src} className="work-strip-card">
              <video src={video.src} poster={video.poster} muted loop playsInline controls preload="metadata" />
              <figcaption>{video.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
