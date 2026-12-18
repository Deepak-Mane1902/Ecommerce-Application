
import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import "../styles/Home.css";

const categories = [
  { icon: "👕", name: "Fashion", count: "Explore styles" },
  { icon: "💻", name: "Electronics", count: "Latest gadgets" },
  { icon: "🏠", name: "Home & Living", count: "Upgrade your space" },
  { icon: "⌚", name: "Accessories", count: "Complete your look" },
];

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 2499,
    oldPrice: 3499,
    rating: 4.8,
    badge: "BEST SELLER",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
  },
  {
    id: 2,
    name: "Classic Everyday Sneakers",
    category: "Fashion",
    price: 1899,
    oldPrice: 2599,
    rating: 4.6,
    badge: "POPULAR",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
  },
  {
    id: 3,
    name: "Minimalist Wrist Watch",
    category: "Accessories",
    price: 1599,
    oldPrice: 2199,
    rating: 4.7,
    badge: "TRENDING",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
  },
  {
    id: 4,
    name: "Modern Desk Lamp",
    category: "Home & Living",
    price: 999,
    oldPrice: 1499,
    rating: 4.5,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const Home = () => {
  return (
    <Layout>
      <main className="home-page">

        {/* HERO SECTION */}
        <section className="home-hero">
          <div className="home-hero-glow hero-glow-one"></div>
          <div className="home-hero-glow hero-glow-two"></div>
          <div className="home-grid-pattern"></div>

          <div className="home-hero-content">
            <span className="home-eyebrow">
              <span className="home-live-dot"></span>
              YOUR NEXT FAVORITE THING IS HERE
            </span>

            <h1>
              Discover More.
              <br />
              <span>Shop Better.</span>
              <br />
              Live Stylishly.
            </h1>

            <p>
              Explore products you'll love, discover new trends,
              and enjoy a shopping experience designed around you.
            </p>

            <div className="home-hero-actions">
              <Link to="/products" className="home-btn-primary">
                Explore Products <span>→</span>
              </Link>

              <Link to="/about" className="home-btn-outline">
                Discover Our Story
              </Link>
            </div>

            <div className="home-hero-highlights">
              <div>
                <strong>Easy</strong>
                <span>Shopping</span>
              </div>
              <div className="home-highlight-divider"></div>
              <div>
                <strong>Secure</strong>
                <span>Experience</span>
              </div>
              <div className="home-highlight-divider"></div>
              <div>
                <strong>Quality</strong>
                <span>Selections</span>
              </div>
            </div>
          </div>

          <div className="home-hero-art">
            <div className="home-orbit orbit-outer"></div>
            <div className="home-orbit orbit-inner"></div>

            <div className="home-hero-circle">
              <div className="home-hero-emoji">🛍️</div>
              <span className="hero-spark spark-one">✦</span>
              <span className="hero-spark spark-two">✧</span>
              <span className="hero-spark spark-three">✦</span>
            </div>

            <div className="home-float-card home-float-top">
              <span>✨</span>
              <div>
                <strong>Discover More</strong>
                <small>Find your favorites</small>
              </div>
            </div>

            <div className="home-float-card home-float-bottom">
              <span>💜</span>
              <div>
                <strong>Shop With Confidence</strong>
                <small>A better shopping journey</small>
              </div>
            </div>
          </div>

          <div className="home-hero-bottom">
            <span>SCROLL TO DISCOVER</span>
            <div className="home-scroll-line"></div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="home-categories home-section">
          <div className="home-section-heading">
            <div>
              <span className="home-section-label">EXPLORE COLLECTIONS</span>
              <h2>Shop by <span>Category</span></h2>
              <p>Find something special in every collection.</p>
            </div>

            <Link to="/products" className="home-view-link">
              View All <span>↗</span>
            </Link>
          </div>

          <div className="home-category-grid">
            {categories.map((category, index) => (
              <Link
                to="/products"
                className="home-category-card"
                key={category.name}
                style={{ "--item-delay": `${index * 0.1}s` }}
              >
                <div className="home-category-icon">{category.icon}</div>
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.count}</p>
                </div>
                <span className="home-category-arrow">↗</span>
              </Link>
            ))}
          </div>
        </section>

        {/* FEATURED PRODUCTS */}
        <section className="home-products home-section">
          <div className="home-section-heading">
            <div>
              <span className="home-section-label">HANDPICKED FOR YOU</span>
              <h2>Featured <span>Products</span></h2>
              <p>Explore some of our popular product picks.</p>
            </div>

            <Link to="/products" className="home-view-link">
              View All Products <span>↗</span>
            </Link>
          </div>

          <div className="home-product-grid">
            {products.map((product, index) => (
              <article
                className="home-product-card"
                key={product.id}
                style={{ "--item-delay": `${index * 0.12}s` }}
              >
                <div className="home-product-image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span className="home-product-badge">{product.badge}</span>

                  <Link
                    to={`/products/${product.id}`}
                    className="home-quick-view"
                    aria-label={`View ${product.name}`}
                  >
                    View Product <span>↗</span>
                  </Link>
                </div>

                <div className="home-product-info">
                  <span className="home-product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <div className="home-product-rating">
                    <span>★</span> {product.rating}
                    <small>Customer rating</small>
                  </div>

                  <div className="home-product-price">
                    <strong>{formatPrice(product.price)}</strong>
                    <del>{formatPrice(product.oldPrice)}</del>
                  </div>

                  <Link
                    to={`/products/${product.id}`}
                    className="home-product-btn"
                  >
                    Explore Product <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROMOTIONAL BANNER */}
        <section className="home-promo">
          <div className="home-promo-decoration promo-decoration-one"></div>
          <div className="home-promo-decoration promo-decoration-two"></div>

          <div className="home-promo-content">
            <span className="home-section-label">A BETTER WAY TO SHOP</span>
            <h2>
              Your Style.
              <span> Your Choices.</span>
              Your Experience.
            </h2>
            <p>
              Great discoveries are just a click away. Explore our
              collection and find what fits your lifestyle.
            </p>

            <Link to="/products" className="home-btn-primary">
              Start Exploring <span>→</span>
            </Link>
          </div>

          <div className="home-promo-visual">
            <div className="home-promo-emoji">🎁</div>
            <div className="home-promo-spark">✦</div>
          </div>
        </section>

        {/* WHY SHOP WITH US */}
        <section className="home-benefits home-section">
          <div className="home-section-heading centered-heading">
            <div>
              <span className="home-section-label">THE DIFFERENCE</span>
              <h2>Shopping Made <span>Simple</span></h2>
              <p>We focus on making your experience smooth and convenient.</p>
            </div>
          </div>

          <div className="home-benefit-grid">
            <div className="home-benefit-card">
              <span>🚚</span>
              <h3>Convenient Delivery</h3>
              <p>Enjoy a straightforward ordering and delivery experience.</p>
            </div>

            <div className="home-benefit-card">
              <span>🔐</span>
              <h3>Secure Shopping</h3>
              <p>Shop with confidence on a platform designed with care.</p>
            </div>

            <div className="home-benefit-card">
              <span>💬</span>
              <h3>Customer Support</h3>
              <p>We're here to help make your shopping journey easier.</p>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="home-final-cta">
          <span className="home-section-label">READY WHEN YOU ARE</span>
          <h2>
            Find Your Next
            <span> Favorite Thing.</span>
          </h2>
          <p>Start exploring and discover something you'll love.</p>

          <Link to="/products" className="home-btn-primary">
            Shop Now <span>→</span>
          </Link>
        </section>

      </main>
    </Layout>
  );
};

export default Home;
