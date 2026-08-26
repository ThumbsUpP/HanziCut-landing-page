export default function LandingPage() {
  return (
    <main className="hero">
      <div className="brand-mark" aria-hidden="true">
        <img src="/logo.svg" alt="" width="128" height="128" />
      </div>

      <div className="copy">
        <p className="eyebrow">Desktop app</p>
        <h1>HanziCut</h1>

        <p className="tagline">
          Chinese study subtitles
          <span> for movies and shows.</span>
        </p>

        <p className="description">
          Turn Chinese subtitles into a study-friendly format with Hanzi,
          pinyin, and translation.
          <strong>Your videos stay on your computer.</strong>
        </p>
      </div>

      <div className="status" aria-label="HanziCut is coming soon">
        <span className="status-dot" aria-hidden="true" />
        Coming soon
      </div>
    </main>
  );
}
