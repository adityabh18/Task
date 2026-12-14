
import { Globe2 } from "lucide-react";

const brands = [
  "HERO / HERO HONDA",
  "BAJAJ",
  "TVS",
  "HONDA",
  "YAMAHA",
  "SUZUKI",
  "LML"
];

function CompatibleModels() {
  return (
    <section className="section compatible-section">

      <div className="container two-column compatible-grid">

        <div className="compatible-image reveal">

          <img
            src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85"
            alt="Motorcycle detail"
            loading="lazy"
          />

          <div className="global-stamp">
            <Globe2 size={22} />
            <strong>15+</strong>
            <span>COUNTRIES SERVED</span>
          </div>

        </div>

        <div className="compatible-copy reveal">

          <span className="eyebrow">
            COMPATIBILITY & RANGE
          </span>

          <h2>
            Parts for the
            <em> brands you know.</em>
          </h2>

          <p>
            We offer replacement parts for a number
            of Hero and Hero Honda, Bajaj, TVS, Honda,
            Yamaha, Suzuki and LML models.
          </p>

          <p>
            Our range includes motorcycles such as
            Splendor and Pulsar, and scooters such as
            Activa and Jupiter. Sharing model details
            helps us identify which parts are relevant
            to your market.
          </p>

          <div className="brand-list">
            {brands.map((brand) => (
              <span key={brand}>{brand}</span>
            ))}
          </div>

          <a className="under-link" href="#contact">
            Ask about compatible models ↗
          </a>

          <small className="compat-note">
            Compatibility depends on model, variant and
            market. Please confirm requirements with our team.
          </small>

        </div>

      </div>

    </section>
  );
}

export default CompatibleModels;
