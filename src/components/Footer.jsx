import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";

/* Componente Footer.jsx */

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">

        <div className="footer-info">
          <p>© 2026 Hood & Diamond</p>

          <div className="social-icons">
            <FaFacebook />
            <FaInstagram />
            <FaXTwitter />
          </div>
        </div>

        <div className="footer-payments">
          <img
            src="/imgs/pagos.png"
            alt="Medios de pago y envíos"
          />
        </div>

      </div>
    </footer>
  );
}
