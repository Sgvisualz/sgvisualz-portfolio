import { PhotoTunnel } from "./components/PhotoTunnel";

export default function Home() {
  return (
    <main className="hero">
      <div className="hero-inner">
        <div className="hero-top">
          <div className="hero-logo">SGVISUALZ STUDIO</div>
          <div className="hero-tag">Cinematic Web Experiences · 2025</div>
        </div>

        <section className="hero-main">
          <div>
            <h1 className="hero-title">
              Cinematic 3D photography
              <br />
              for bold digital brands.
            </h1>

            <p className="hero-subtitle">
              A premium, GSAP‑driven 3D tunnel that turns your images into an
              immersive, agency‑grade hero section.
            </p>

            <div className="hero-meta">
              <span>
                <span className="hero-meta-dot" />
                GSAP Motion
              </span>
              <span>Infinite Depth</span>
              <span>Responsive</span>
            </div>
          </div>

          <div>
            <PhotoTunnel />
          </div>
        </section>

        <div className="hero-bottom">
          <div className="hero-bottom-left">
            Crafting immersive visuals for photographers, DJs, and creative
            studios who want their homepage to feel like a trailer.
          </div>

          <div className="hero-bottom-right">
            <div>Selected stack</div>
            <div>Next.js · GSAP · TypeScript</div>
          </div>
        </div>
      </div>
    </main>
  );
}
