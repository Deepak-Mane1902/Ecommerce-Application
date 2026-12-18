
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import "../styles/Products.css";

const productsData = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 2499,
    oldPrice: 3999,
    rating: 4.8,
    reviews: 124,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
  },
  {
    id: 2,
    name: "Minimal Classic Watch",
    category: "Accessories",
    price: 1899,
    oldPrice: 2999,
    rating: 4.6,
    reviews: 86,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
  },
  {
    id: 3,
    name: "Modern Running Sneakers",
    category: "Fashion",
    price: 3299,
    oldPrice: 4599,
    rating: 4.9,
    reviews: 210,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
  },
  {
    id: 4,
    name: "Premium Leather Backpack",
    category: "Accessories",
    price: 2199,
    oldPrice: 3499,
    rating: 4.7,
    reviews: 95,
    badge: "New",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
  },
  {
    id: 5,
    name: "Smart Fitness Watch",
    category: "Electronics",
    price: 2799,
    oldPrice: 3999,
    rating: 4.5,
    reviews: 142,
    badge: "Hot Deal",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
  },
  {
    id: 6,
    name: "Everyday Casual Sneakers",
    category: "Fashion",
    price: 1999,
    oldPrice: 2999,
    rating: 4.7,
    reviews: 112,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700",
  },
  {
    id: 7,
    name: "Designer Sunglasses",
    category: "Accessories",
    price: 1499,
    oldPrice: 2499,
    rating: 4.4,
    reviews: 67,
    badge: "Limited",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
  },
  {
    id: 8,
    name: "Portable Bluetooth Speaker",
    category: "Electronics",
    price: 1699,
    oldPrice: 2599,
    rating: 4.8,
    reviews: 178,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700",
  },
];

const categories = [
  "All Products",
  "Electronics",
  "Fashion",
  "Accessories",
];

const Products = () => {
  const [products] = useState(productsData);
  const [category, setCategory] = useState("All Products");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(5000);
  const [wishlist, setWishlist] = useState([]);
  const [quickView, setQuickView] = useState(null);
  const [cart, setCart] = useState([]);
  const [visibleCount, setVisibleCount] = useState(8);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category !== "All Products") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (search.trim()) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    result = result.filter(
      (product) => product.price <= maxPrice
    );

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, category, search, sort, maxPrice]);

  const toggleWishlist = (id) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const addToCart = (product) => {
    setCart((previous) => [...previous, product]);
  };

  const resetFilters = () => {
    setCategory("All Products");
    setSearch("");
    setSort("featured");
    setMaxPrice(5000);
    setVisibleCount(8);
  };

  return (
    <Layout>
      <main className="products-page">

        {/* HERO */}
        <section className="products-hero">
          <div className="products-hero-content">
            <span className="products-eyebrow">
              DISCOVER SOMETHING NEW
            </span>

            <h1>
              Find Your
              <span> Perfect Match.</span>
            </h1>

            <p>
              Explore our exclusive collection of carefully
              selected products made for your lifestyle.
            </p>

            <div className="products-hero-stats">
              <div>
                <strong>500+</strong>
                <span>Products</span>
              </div>
              <div>
                <strong>4.9/5</strong>
                <span>Customer Rating</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Quality Focus</span>
              </div>
            </div>
          </div>

          <div className="products-hero-decoration">
            <div className="hero-orbit orbit-one"></div>
            <div className="hero-orbit orbit-two"></div>
            <div className="hero-glow"></div>
            <span className="hero-floating-star">✦</span>
            <span className="hero-floating-circle"></span>
            <div className="hero-decoration-text">EXPLORE<br />MORE</div>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="products-container">

          <div className="products-heading">
            <div>
              <span className="section-eyebrow">OUR COLLECTION</span>
              <h2>Explore Products</h2>
              <p>Find the products that match your style.</p>
            </div>

            <div className="products-count">
              <strong>{filteredProducts.length}</strong> Products Found
            </div>
          </div>

          {/* SEARCH AND FILTER BAR */}
          <div className="products-toolbar">
            <div className="products-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search your favorite products..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(8);
                }}
              />
            </div>

            <div className="products-sort">
              <label htmlFor="product-sort">Sort by</label>
              <select
                id="product-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          <div className="products-layout">

            {/* SIDEBAR */}
            <aside className="products-sidebar">
              <div className="filter-header">
                <h3>Filters</h3>
                <button onClick={resetFilters}>Reset</button>
              </div>

              <div className="filter-group">
                <h4>Categories</h4>

                {categories.map((item) => (
                  <button
                    key={item}
                    className={`category-filter ${
                      category === item ? "active" : ""
                    }`}
                    onClick={() => {
                      setCategory(item);
                      setVisibleCount(8);
                    }}
                  >
                    <span>{item}</span>
                    <span className="category-arrow">→</span>
                  </button>
                ))}
              </div>

              <div className="filter-divider"></div>

              <div className="filter-group">
                <h4>Maximum Price</h4>

                <div className="price-value">
                  <span>₹0</span>
                  <strong>₹{maxPrice.toLocaleString("en-IN")}</strong>
                </div>

                <input
                  type="range"
                  min="500"
                  max="5000"
                  step="100"
                  value={maxPrice}
                  onChange={(e) => {
                    setMaxPrice(Number(e.target.value));
                    setVisibleCount(8);
                  }}
                  className="price-slider"
                />
              </div>

              <div className="filter-divider"></div>

              <div className="sidebar-promo">
                <span>EXCLUSIVE COLLECTION</span>
                <h3>Upgrade Your Everyday.</h3>
                <p>Discover something worth keeping.</p>
                <span className="promo-star">✦</span>
              </div>
            </aside>

            {/* PRODUCT GRID */}
            <div className="products-results">

              <div className="active-filters">
                <span>Showing results for:</span>
                <strong>{category}</strong>
                {search && <strong>"{search}"</strong>}
              </div>

              {filteredProducts.length > 0 ? (
                <>
                  <div className="products-grid">
                    {filteredProducts
                      .slice(0, visibleCount)
                      .map((product, index) => (
                        <article
                          className="product-card"
                          key={product.id}
                          style={{ "--card-index": index }}
                        >
                          <div className="product-image-wrapper">

                            <img
                              src={product.image}
                              alt={product.name}
                              className="product-image"
                            />

                            <span className="product-badge">
                              {product.badge}
                            </span>

                            <button
                              className={`wishlist-btn ${
                                wishlist.includes(product.id)
                                  ? "wishlisted"
                                  : ""
                              }`}
                              onClick={() => toggleWishlist(product.id)}
                              aria-label="Toggle wishlist"
                            >
                              {wishlist.includes(product.id) ? "♥" : "♡"}
                            </button>

                            <button
                              className="quick-view-btn"
                              onClick={() => setQuickView(product)}
                            >
                              Quick View
                            </button>
                          </div>

                          <div className="product-info">
                            <span className="product-category">
                              {product.category}
                            </span>

                            <h3>{product.name}</h3>

                            <div className="product-rating">
                              <span>★</span>
                              <strong>{product.rating}</strong>
                              <small>({product.reviews} reviews)</small>
                            </div>

                            <div className="product-card-bottom">
                              <div className="product-pricing">
                                <strong>
                                  ₹{product.price.toLocaleString("en-IN")}
                                </strong>
                                <del>
                                  ₹{product.oldPrice.toLocaleString("en-IN")}
                                </del>
                              </div>

                              <button
                                className="add-cart-btn"
                                onClick={() => addToCart(product)}
                                aria-label={`Add ${product.name} to cart`}
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                  </div>

                  {visibleCount < filteredProducts.length && (
                    <div className="load-more-wrapper">
                      <button
                        className="load-more-btn"
                        onClick={() =>
                          setVisibleCount((count) => count + 8)
                        }
                      >
                        Load More Products <span>↓</span>
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="no-products">
                  <span>⌕</span>
                  <h3>No products found</h3>
                  <p>Try changing your search or filters.</p>
                  <button onClick={resetFilters}>Clear All Filters</button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* BOTTOM PROMO */}
        <section className="products-bottom-banner">
          <div>
            <span>YOUR NEXT FAVORITE IS WAITING</span>
            <h2>Good Choices. Great Style.</h2>
            <p>Explore a collection designed to make every day better.</p>
          </div>
          <Link to="/" className="banner-home-btn">
            Back to Home →
          </Link>
        </section>

        {/* QUICK VIEW MODAL */}
        {quickView && (
          <div
            className="quick-view-overlay"
            onClick={() => setQuickView(null)}
          >
            <div
              className="quick-view-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setQuickView(null)}
                aria-label="Close quick view"
              >
                ×
              </button>

              <img src={quickView.image} alt={quickView.name} />

              <div className="quick-view-content">
                <span className="product-category">
                  {quickView.category}
                </span>
                <h2>{quickView.name}</h2>

                <div className="product-rating">
                  <span>★</span>
                  <strong>{quickView.rating}</strong>
                  <small>({quickView.reviews} reviews)</small>
                </div>

                <div className="quick-view-price">
                  ₹{quickView.price.toLocaleString("en-IN")}
                  <del>
                    ₹{quickView.oldPrice.toLocaleString("en-IN")}
                  </del>
                </div>

                <p>
                  Discover a product designed to complement your
                  everyday lifestyle. Add it to your cart to get started.
                </p>

                <button
                  className="modal-cart-btn"
                  onClick={() => {
                    addToCart(quickView);
                    setQuickView(null);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CART FEEDBACK */}
        {cart.length > 0 && (
          <div className="cart-feedback">
            <span>✓</span>
            {cart.length} item{cart.length > 1 ? "s" : ""} added
            <button onClick={() => setCart([])}>Clear</button>
          </div>
        )}

      </main>
    </Layout>
  );
};

export default Products;
