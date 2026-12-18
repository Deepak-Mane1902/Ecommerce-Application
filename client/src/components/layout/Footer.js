
import React from "react";
import "../../styles/Footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="main-footer">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">
          <a href="/" className="footer-logo">
            <span className="footer-logo-icon">E</span>
            Ecommerce 
          </a>

          <p className="footer-description">
            Discover quality products at great prices.
            Shop your favorite products with ease and convenience.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/cart">Products</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div className="footer-section">
          <h3>Customer Support</h3>
          <ul>
            <li><Link to="/faq">FAQs</Link></li>
            <li><Link to="/shipping">Shipping Information</Link></li>
            <li><Link to="/returns">Returns & Refunds</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <ul className="footer-contact">
            <li>
              <span>✉</span>
              <a href="mailto:support@example.com">
                support@example.com
              </a>
            </li>

            <li>
              <span>☎</span>
              <a href="tel:+911234567890">
                +91 12345 67890
              </a>
            </li>

            <li>
              <span>⌖</span>
              <span>India</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>
          © {currentYear} Ecommerce Website. All Rights Reserved.
        </p>

        <p className="footer-credit">
          Designed with <span>♥</span> by TechInfoYT
        </p>
      </div>

    </footer>
  );
};

export default Footer;
