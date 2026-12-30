
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="footer-main">

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              NEXIREY
              <span>FRESH VEGETABLES & PRODUCE</span>
            </a>

            <p>
              Your neighbourhood destination for fresh
              vegetables and healthy cooking essentials.
              Quality produce, fair prices, and co-operative
              local service.
            </p>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <a href="#home">Home</a>
            <a href="#about">About Our Shop</a>
            <a href="#categories">Vegetable Categories</a>
            <a href="#newsletter">Stay Connected</a>
          </div>

          <div className="footer-links">
            <h3>Get in Touch</h3>
            <a href="#contact">Contact Us</a>
            <a href="#contact">WhatsApp Enquiries</a>
            <a href="#contact">Product Enquiries</a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Nexirey. All rights reserved.
          </p>

          <a href="#home">Back to Top ↑</a>
        </div>

      </div>

    </footer>
  )
}

export default Footer
