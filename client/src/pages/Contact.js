
import React, { useState } from "react";
import Layout from "../components/layout/Layout";
import "../styles/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // UI feedback only. Connect this handler to your backend
    // API to actually send and store contact messages.
    setSuccess("Thank you! Your message is ready to be connected to our support team.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <Layout>
      <main className="contact-page">
        <div className="contact-stars">
          {Array.from({ length: 18 }).map((_, index) => (
            <span
              key={index}
              className="contact-star"
              style={{
                left: `${(index * 43 + 9) % 100}%`,
                top: `${(index * 37 + 5) % 100}%`,
                animationDelay: `${(index % 5) * 0.5}s`,
              }}
            />
          ))}
        </div>

        <section className="contact-wrapper">
          <div className="contact-heading">
            <span className="contact-badge">
              <span className="contact-badge-dot"></span>
              GET IN TOUCH
            </span>

            <h1>
              Let's Start a <span>Conversation</span>
            </h1>

            <p>
              Have a question, suggestion, or need help with your order?
              We'd love to hear from you.
            </p>
          </div>

          <div className="contact-grid">
            {/* Contact Information */}
            <aside className="contact-info">
              <div>
                <h2>Contact Information</h2>
                <p className="contact-info-description">
                  Our team is here to help. Reach out to us through the
                  details below.
                </p>
              </div>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="contact-info-icon">✉</div>
                  <div>
                    <h3>Email Us</h3>
                    <p>support@yourstore.com</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">☎</div>
                  <div>
                    <h3>Call Us</h3>
                    <p>+91 XXXXX XXXXX</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">⌖</div>
                  <div>
                    <h3>Our Location</h3>
                    <p>Your Store Location, India</p>
                  </div>
                </div>
              </div>

              <div className="contact-social">
                <h3>We're always happy to help!</h3>
                <p>Connect with us and stay updated.</p>
                <div className="contact-social-links">
                  <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
                  <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">FB</a>
                  <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">IN</a>
                </div>
              </div>
            </aside>

            {/* Contact Form */}
            <div className="contact-form-card">
              <div className="contact-form-heading">
                <h2>Send Us a Message</h2>
                <p>Fill in the details and we'll be happy to assist you.</p>
              </div>

              {success && (
                <div className="contact-success" role="status">
                  ✓ {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">Your Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="6"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="contact-submit-btn">
                  Send Message <span>→</span>
                </button>
              </form>
            </div>
          </div>

          <div className="contact-bottom-text">
            <span>✦</span> We're just one message away.
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default Contact;
