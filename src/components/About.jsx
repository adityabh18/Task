
import { Factory } from "lucide-react";

function About() {
  return (
    <section className="section about-section" id="about">

      <div className="container two-column">

        <div className="reveal">

          <span className="eyebrow">
            ABOUT POONAM INDUSTRIES
          </span>

          <h2>
            From a single store to
            <em> global supply.</em>
          </h2>

          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=85"
              alt="Manufacturing facility"
            />

            <span>
              <Factory size={17} />
              Manufacturing roots in New Delhi
            </span>
          </div>

        </div>

        <div className="about-copy reveal">

          <span className="small-label">
            OUR STORY · SINCE 1988
          </span>

          <p className="lead">
            We started as a single-store trading business
            in Delhi in 1988. Today, we produce and supply
            coloured plastic items and spare parts from
            three dedicated manufacturing sections in
            Bawana and Prahaladpur, New Delhi.
          </p>

          <p>
            We serve customers throughout India and in
            over 15 countries worldwide. Our mission is
            to manufacture and supply high-quality
            components that raise the standard for
            two-wheeler spare parts.
          </p>

          <p>
            This is achieved through in-process inspection
            and by liaising with distribution partners to
            understand market demand for product types,
            styles and volumes.
          </p>

          <a className="under-link" href="#quality">
            Explore our manufacturing process ↗
          </a>

          <div className="stats-row">
            <div>
              <strong>35+</strong>
              <span>Years of experience</span>
            </div>

            <div>
              <strong>15+</strong>
              <span>Countries reached</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Manufacturing sections</span>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
