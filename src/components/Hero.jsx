
import { ArrowRight, ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-bg"></div>
      <div className="hero-overlay"></div>

      <div className="container hero-content">

        <span className="eyebrow eyebrow-light">
          BUILT ON EXPERIENCE. DRIVEN BY QUALITY.
        </span>

        <h1>
          We make two-wheeler
          <em> spare parts </em>
          dealers can stock with confidence.
        </h1>

        <p>
          Poonam Industries is a manufacturer and exporter
          of injection moulded plastic products, backed by
          in-house finishing and quality inspection.
        </p>

        <div className="hero-actions">

          <a className="button button-orange" href="#contact">
            Contact us <ArrowRight size={17} />
          </a>

          <a className="text-link light-link" href="#about">
            Discover our story <ArrowUpRight size={16} />
          </a>

        </div>

        <div className="hero-stats">
          <div>
            <strong>1988</strong>
            <span>Established</span>
          </div>

          <div>
            <strong>15+</strong>
            <span>Countries served</span>
          </div>

          <div>
            <strong>03</strong>
            <span>Manufacturing sections</span>
          </div>
        </div>

      </div>

      <a className="scroll-link" href="#about">
        SCROLL TO EXPLORE ↓
      </a>

    </section>
  );
}

export default Hero;
