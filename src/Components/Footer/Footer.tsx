import { Link } from "react-router-dom";
import { dondonAdventure } from "../../data/adventures";
import "./Footer.scss";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <p>Ana&apos;s Adventures</p>
        <span>Motorcycle rentals first. Island adventures close behind.</span>
      </div>
      <div className="footer__links">
        <Link to="/">Motorcycle Rentals</Link>
        <Link to="/the-dondon-adventure">The Dondon Adventure</Link>
        <a href={dondonAdventure.whatsappUrl}>Dondon WhatsApp</a>
      </div>
    </footer>
  );
};

export default Footer;
