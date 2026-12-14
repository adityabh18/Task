
import { useState } from "react";
import {
  Mail,
  MapPin,
  ArrowRight,
  Building2,
  Globe2,
  CheckCircle2,
  Factory
} from "lucide-react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.target.reset();
  }

  return (
    <section className="contact-section" id="contact">

      <div className="container">

        {/* SECTION HEADER */}

        <div className="contact-header reveal">
          <span className="section-tag">
            GET IN TOUCH
          </span>

          <h2 className="section-title">
            Let's Build a <span>Business</span> Relationship
          </h2>

          <p className="section-description">
            Looking for reliable two-wheeler plastic components?
            Share your requirements with our team and let's discuss
            how we can support your business.
          </p>
        </div>

        <div className="contact-grid">

          {/* LEFT INFORMATION */}

          <div className="contact-info reveal">

            <div className="contact-info-heading">
              <span className="contact-kicker">
                BUSINESS & EXPORT ENQUIRIES
              </span>

              <h3>
                Tell us about your
                <span> requirements.</span>
              </h3>

              <p>
                Whether you are a distributor, wholesaler,
                retailer or international buyer, we are ready
                to understand your requirements.
              </p>
            </div>

            {/* CONTACT INFORMATION */}

            <div className="contact-info-list">

              <div className="contact-info-item">
                <div className="contact-icon">
                  <MapPin size={21} />
                </div>

                <div>
                  <h4>Manufacturing Locations</h4>
                  <p>
                    Bawana & Prahaladpur,
                    New Delhi, India
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <Mail size={21} />
                </div>

                <div>
                  <h4>Business Enquiries</h4>
                  <p>
                    Contact our team for product
                    and export-related discussions.
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <Globe2 size={21} />
                </div>

                <div>
                  <h4>International Supply</h4>
                  <p>
                    Export support, custom packaging
                    and labelling requirements.
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <Factory size={21} />
                </div>

                <div>
                  <h4>Manufacturing Expertise</h4>
                  <p>
                    Two-wheeler plastic components
                    and painted spare parts.
                  </p>
                </div>
              </div>

            </div>

            {/* BOTTOM NOTE */}

            <div className="contact-note">
              <Building2 size={19} />

              <p>
                <strong>POONAM INDUSTRIES</strong>
                <span>
                  Manufacturing quality components since 1988.
                </span>
              </p>
            </div>

          </div>

          {/* RIGHT FORM */}

          <div className="contact-form-wrapper reveal">

            <div className="form-header">
              <div>
                <span className="form-kicker">
                  SEND AN ENQUIRY
                </span>

                <h3>Start a Conversation</h3>

                <p>
                  Fill in the details below. Our team can
                  review your business requirements.
                </p>
              </div>

              <div className="form-header-icon">
                <Mail size={23} />
              </div>
            </div>

            <form
              className="enquiry-form"
              onSubmit={handleSubmit}
            >

              <div className="form-row">

                <label>
                  Full Name <span>*</span>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    required
                  />
                </label>

                <label>
                  Company Name

                  <input
                    type="text"
                    name="company"
                    placeholder="Your company name"
                  />
                </label>

              </div>

              <div className="form-row">

                <label>
                  Email Address <span>*</span>

                  <input
                    type="email"
                    name="email"
                    placeholder="name@company.com"
                    required
                  />
                </label>

                <label>
                  Phone Number

                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </label>

              </div>

              <div className="form-row">

                <label>
                  Enquiry Type <span>*</span>

                  <select
                    name="type"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select enquiry type
                    </option>

                    <option value="domestic">
                      Domestic Supply
                    </option>

                    <option value="export">
                      Export Enquiry
                    </option>

                    <option value="product">
                      Product Information
                    </option>

                    <option value="bulk">
                      Bulk Order
                    </option>

                    <option value="other">
                      Other Business Enquiry
                    </option>
                  </select>
                </label>

                <label>
                  Destination

                  <input
                    type="text"
                    name="destination"
                    placeholder="City / Country"
                  />
                </label>

              </div>

              <label>
                Your Requirements <span>*</span>

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Please mention product names, vehicle models, colours, quantities and packaging requirements..."
                  required
                />
              </label>

              <button
                className="submit-button"
                type="submit"
              >
                Submit Business Enquiry
                <ArrowRight size={18} />
              </button>

              {submitted && (
                <div className="success-message">
                  <CheckCircle2 size={19} />
                  <p>
                    Thank you! Your form has been submitted
                    in this demo. No enquiry has been sent
                    to the company yet.
                  </p>
                </div>
              )}

              <div className="form-disclaimer">
                Your information is requested for business
                enquiry purposes. This demo does not transmit
                or store form submissions.
              </div>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;
