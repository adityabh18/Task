
import {
  Paintbrush,
  Gauge,
  PackageCheck,
  CheckCircle2
} from "lucide-react";

const steps = [
  {
    Icon: Paintbrush,
    title: "In-house finishing and painting",
    text: "Surface treatment and painting are undertaken internally. Components are inspected before painting at our Bawana facility, which has five temperature-controlled paint booths. Painted groups are assessed for sheen and bonding."
  },
  {
    Icon: Gauge,
    title: "Indicator testing and quality checks",
    text: "Indicator test samples are subjected to 100,000 blink testing. Every fitted indicator is then tested for light output before packing."
  },
  {
    Icon: PackageCheck,
    title: "Packing and final inspection",
    text: "We tailor packing to your distribution needs. Final inspections are carried out before despatch, and export consignments can be packed in your specified cartons with your labelling."
  }
];

function WhyChooseUs() {
  return (
    <section className="section quality-section" id="quality">

      <div className="container quality-grid">

        <div className="quality-intro reveal">

          <span className="eyebrow eyebrow-light">
            WHY CHOOSE POONAM INDUSTRIES?
          </span>

          <h2>
            Quality is built into
            <em> every stage.</em>
          </h2>

          <p>
            Our internal finishing and inspection
            capabilities help us deliver consistent
            products, dependable performance and
            packing that works for your business.
          </p>

          <a className="button button-outline" href="#contact">
            Discuss your requirements ↗
          </a>

        </div>

        <div className="quality-steps">

          {steps.map(({ Icon, title, text }, index) => (

            <article className="quality-step reveal" key={title}>

              <div className="step-icon">
                <Icon size={23} />
              </div>

              <div>

                <span className="small-label">
                  0{index + 1} / OUR PROCESS
                </span>

                <h3>{title}</h3>

                <p>{text}</p>

              </div>

              <CheckCircle2 className="step-check" size={19} />

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;
