
import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import "../styles/About.css";

const About = () => {
  const features = [
    {
      icon: "🚀",
      title: "Fast Delivery",
      description:
        "We make shopping convenient with a smooth and reliable delivery experience.",
    },
    {
      icon: "💎",
      title: "Quality Products",
      description:
        "Discover carefully selected products that deliver value and quality.",
    },
    {
      icon: "🔒",
      title: "Secure Shopping",
      description:
        "Your shopping experience and personal information matter to us.",
    },
    {
      icon: "💬",
      title: "Customer Support",
      description:
        "Our goal is to make every shopping experience simple and enjoyable.",
    },
  ];

  return (
    <Layout title={"About us - Ecommerce"}>
      <main className="about-page">

        {/* HERO SECTION */}
        <section className="about-hero">
          <div className="about-glow about-glow-one"></div>
          <div className="about-glow about-glow-two"></div>

          <div className="about-floating-circle circle-one"></div>
          <div className="about-floating-circle circle-two"></div>
          <div className="about-floating-circle circle-three"></div>

          <div className="about-hero-content">
            <span className="about-tag">
              <span className="about-tag-dot"></span>
              GET TO KNOW US
            </span>

            <h1>
              Shopping Made
              <span> Extraordinary.</span>
            </h1>

            <p>
              We believe shopping should be more than just buying products.
              It should be a simple, enjoyable, and memorable experience.
            </p>

            <div className="about-hero-buttons">
              <Link to="/products" className="about-primary-btn">
                Explore Products <span>→</span>
              </Link>

              <Link to="/contact" className="about-secondary-btn">
                Contact Us
              </Link>
            </div>

            <div className="about-scroll-indicator">
              <span></span>
              SCROLL TO EXPLORE
            </div>
          </div>

          <div className="about-hero-visual">
            <div className="about-visual-ring ring-one"></div>
            <div className="about-visual-ring ring-two"></div>

            <div className="about-main-icon">
              <span>🛍️</span>
            </div>

            <div className="about-floating-card floating-card-one">
              <span>✨</span>
              <div>
                <strong>Quality First</strong>
                <small>Always our priority</small>
              </div>
            </div>

            <div className="about-floating-card floating-card-two">
              <span>💜</span>
              <div>
                <strong>Made For You</strong>
                <small>Your satisfaction matters</small>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT CONTENT */}
        <section className="about-intro section-padding">
          <div className="about-intro-visual">
            <div className="about-image-card">
              <div className="about-image-decoration">
                <span>✦</span>
                <span>✧</span>
                <span>✦</span>
              </div>

              <div className="about-shopping-illustration">
                <span>🛒</span>
              </div>

              <div className="about-image-caption">
                <span>YOUR SHOPPING DESTINATION</span>
                <strong>Discover. Shop. Enjoy.</strong>
              </div>
            </div>
          </div>

          <div className="about-intro-content">
            <span className="about-section-label">WHO WE ARE</span>

            <h2>
              More Than Just
              <span> An Online Store</span>
            </h2>

            <p>
              Welcome to Ecommerce, your destination for a convenient and
              enjoyable online shopping experience.
            </p>

            <p>
              Our platform is designed to bring buyers and sellers together
              through a simple shopping experience. From exploring products
              to discovering new favorites, we want every step to feel easy.
            </p>

            <p>
              We continuously aim to improve the way people discover and
              purchase products online.
            </p>

            <Link to="/products" className="about-text-link">
              Discover Our Products <span>↗</span>
            </Link>
          </div>
        </section>

        {/* MISSION AND VISION */}
        <section className="about-purpose section-padding">
          <div className="about-section-heading">
            <span className="about-section-label">OUR PURPOSE</span>
            <h2>
              What Drives <span>Us Forward</span>
            </h2>
            <p>
              Everything we do is built around making online shopping better.
            </p>
          </div>

          <div className="about-purpose-grid">
            <article className="about-purpose-card">
              <div className="purpose-icon">🎯</div>
              <span className="purpose-number">01</span>
              <h3>Our Mission</h3>
              <p>
                To create a convenient and accessible shopping platform
                where buyers can discover products and sellers can reach
                more customers.
              </p>
            </article>

            <article className="about-purpose-card">
              <div className="purpose-icon">🔭</div>
              <span className="purpose-number">02</span>
              <h3>Our Vision</h3>
              <p>
                To build a trusted online shopping destination that makes
                product discovery and buying easier for everyone.
              </p>
            </article>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="about-features section-padding">
          <div className="about-section-heading">
            <span className="about-section-label">WHY CHOOSE US</span>
            <h2>
              The Experience You <span>Deserve</span>
            </h2>
            <p>
              We focus on the details that make your shopping journey better.
            </p>
          </div>

          <div className="about-features-grid">
            {features.map((feature, index) => (
              <article
                className="about-feature-card"
                key={feature.title}
                style={{ "--delay": `${index * 0.12}s` }}
              >
                <div className="about-feature-icon">{feature.icon}</div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <span className="feature-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="about-cta">
          <div className="about-cta-glow"></div>

          <div className="about-cta-content">
            <span className="about-section-label">YOUR JOURNEY STARTS HERE</span>

            <h2>
              Ready to Discover
              <span> Something Amazing?</span>
            </h2>

            <p>
              Explore our collection and find products you'll love.
            </p>

            <div className="about-cta-buttons">
              <Link to="/products" className="about-primary-btn">
                Start Shopping <span>→</span>
              </Link>

              <Link to="/contact" className="about-secondary-btn">
                Get In Touch
              </Link>
            </div>
          </div>
        </section>

      </main>
    </Layout>
  );
};

export default About;
