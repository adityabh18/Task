
import { ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-main">

        <a href="#home" className="logo footer-logo">

          <span className="logo-mark">
            PI<span>.</span>
          </span>

          <span>
            <strong>POONAM INDUSTRIES</strong>
            <small>PLASTIC COMPONENTS & SPARES</small>
          </span>

        </a>

        <p>
          Manufacturer and exporter of injection-moulded
          plastic products and two-wheeler spare parts.
        </p>

        <a className="back-top" href="#home">
          BACK TO TOP <ArrowUpRight size={16} />
        </a>

      </div>

      <div className="container footer-bottom">

        <span>
          © {new Date().getFullYear()} Poonam Industries.
          All rights reserved.
        </span>

        <span>New Delhi, India</span>

      </div>

    </footer>
  );
}

export default Footer;