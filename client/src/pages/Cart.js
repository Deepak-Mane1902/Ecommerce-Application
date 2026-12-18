
import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaShoppingBag,
  FaTrash,
  FaPlus,
  FaMinus,
  FaArrowLeft,
  FaArrowRight,
  FaTag,
  FaTruck,
  FaShieldAlt,
  FaBoxOpen,
  FaCheckCircle,
  FaShoppingCart,
} from "react-icons/fa";

import Layout from "../components/layout/Layout";
import "../styles/Cart.css";

const initialCart = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 2499,
    oldPrice: 3299,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    color: "Black",
  },
  {
    id: 2,
    name: "Classic Minimalist Watch",
    category: "Accessories",
    price: 1899,
    oldPrice: 2499,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    color: "Silver",
  },
  {
    id: 3,
    name: "Modern Casual Sneakers",
    category: "Fashion",
    price: 1599,
    oldPrice: 2199,
    quantity: 2,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    color: "Red",
  },
];

const Cart = () => {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState(initialCart);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  // Calculate subtotal
  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ),
    [cartItems]
  );

  // Calculate total quantity
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate shipping
  const shipping =
    subtotal === 0 || subtotal >= 2999 ? 0 : 99;

  // Calculate final total
  const total = subtotal + shipping - discount;

  // Increase quantity
  const increaseQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, item.quantity - 1),
            }
          : item
      )
    );
  };

  // Remove product
  const removeItem = (id) => {
    setCartItems((prev) =>
      prev.filter((item) => item.id !== id)
    );

    setDiscount(0);
    setPromoApplied(false);
    setPromoMessage("");
    setPromoCode("");
  };

  // Apply promo code
  const applyPromo = (e) => {
    e.preventDefault();

    if (!promoCode.trim()) {
      setPromoMessage("Please enter a promo code.");
      return;
    }

    if (promoCode.trim().toUpperCase() === "WELCOME10") {
      if (subtotal === 0) {
        setPromoMessage(
          "Add products before applying a promo code."
        );
        return;
      }

      const calculatedDiscount = Math.round(
        subtotal * 0.1
      );

      setDiscount(calculatedDiscount);
      setPromoApplied(true);
      setPromoMessage(
        "Congratulations! 10% discount applied."
      );
    } else {
      setDiscount(0);
      setPromoApplied(false);
      setPromoMessage(
        "Invalid promo code. Please try again."
      );
    }
  };

  // Handle checkout
  const handleCheckout = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    navigate("/checkout");
  };

  // Format price
  const formatPrice = (price) =>
    `₹${price.toLocaleString("en-IN")}`;

  return (
    <Layout>
      <main className="cart-page">

        {/* Background decoration */}
        <div className="cart-bg-circle circle-one"></div>
        <div className="cart-bg-circle circle-two"></div>

        {/* Cart Header */}
        <section className="cart-hero">
          <div className="cart-hero-content">
            <span className="cart-eyebrow">
              <FaShoppingBag /> YOUR SHOPPING SPACE
            </span>

            <h1>
              Shopping <span>Cart.</span>
            </h1>

            <p>
              Your favorite products are just one step away.
              Review your items and get ready to checkout.
            </p>

            <div className="cart-item-count">
              <FaShoppingCart />
              <span>
                {totalQuantity}{" "}
                {totalQuantity === 1 ? "Item" : "Items"} in
                your cart
              </span>
            </div>
          </div>

          <div className="cart-hero-icon">
            <div className="cart-icon-circle">
              <FaShoppingBag />
              <span>{totalQuantity}</span>
            </div>

            <div className="cart-floating-dot dot-one"></div>
            <div className="cart-floating-dot dot-two"></div>
            <div className="cart-floating-dot dot-three"></div>
          </div>
        </section>

        {/* Cart Content */}
        <section className="cart-main">

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-animation">
                <FaBoxOpen />
              </div>

              <h2>Your cart is feeling lonely!</h2>

              <p>
                Looks like you haven't added anything to
                your cart yet. Let's find something you'll
                love.
              </p>

              <Link
                to="/products"
                className="continue-shopping-btn"
              >
                Explore Products <FaArrowRight />
              </Link>
            </div>
          ) : (
            <div className="cart-layout">

              {/* Product List */}
              <div className="cart-products-section">

                <div className="cart-section-heading">
                  <div>
                    <h2>Your Products</h2>
                    <p>
                      You have {totalQuantity} items in your
                      shopping bag.
                    </p>
                  </div>

                  <span className="cart-secure-label">
                    <FaShieldAlt /> Secure Shopping
                  </span>
                </div>

                <div className="cart-products-list">
                  {cartItems.map((item, index) => (
                    <article
                      className="cart-product-card"
                      key={item.id}
                      style={{
                        animationDelay: `${index * 0.12}s`,
                      }}
                    >
                      <div className="cart-product-image">
                        <img
                          src={item.image}
                          alt={item.name}
                        />

                        <span className="cart-product-category">
                          {item.category}
                        </span>
                      </div>

                      <div className="cart-product-info">
                        <div className="cart-product-top">
                          <div>
                            <h3>{item.name}</h3>

                            <p className="cart-product-color">
                              Color: {item.color}
                            </p>
                          </div>

                          <button
                            className="cart-remove-btn"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            title="Remove item"
                          >
                            <FaTrash />
                          </button>
                        </div>

                        <div className="cart-product-bottom">
                          <div className="cart-price">
                            <strong>
                              {formatPrice(item.price)}
                            </strong>

                            <del>
                              {formatPrice(item.oldPrice)}
                            </del>
                          </div>

                          <div className="cart-quantity">
                            <button
                              onClick={() =>
                                decreaseQuantity(item.id)
                              }
                              aria-label="Decrease quantity"
                            >
                              <FaMinus />
                            </button>

                            <span>{item.quantity}</span>

                            <button
                              onClick={() =>
                                increaseQuantity(item.id)
                              }
                              aria-label="Increase quantity"
                            >
                              <FaPlus />
                            </button>
                          </div>

                          <strong className="cart-item-total">
                            {formatPrice(
                              item.price * item.quantity
                            )}
                          </strong>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <Link
                  to="/products"
                  className="cart-back-link"
                >
                  <FaArrowLeft /> Continue Shopping
                </Link>

              </div>

              {/* Order Summary */}
              <aside className="cart-summary">

                <div className="summary-heading">
                  <div>
                    <span>YOUR ORDER</span>
                    <h2>Order Summary</h2>
                  </div>

                  <FaShoppingBag />
                </div>

                <div className="summary-details">
                  <div className="summary-row">
                    <span>
                      Subtotal ({totalQuantity} items)
                    </span>

                    <strong>
                      {formatPrice(subtotal)}
                    </strong>
                  </div>

                  <div className="summary-row">
                    <span>Shipping Fee</span>

                    <strong
                      className={
                        shipping === 0 ? "free-shipping" : ""
                      }
                    >
                      {shipping === 0
                        ? "FREE"
                        : formatPrice(shipping)}
                    </strong>
                  </div>

                  {discount > 0 && (
                    <div className="summary-row discount-row">
                      <span>Discount</span>

                      <strong>
                        -{formatPrice(discount)}
                      </strong>
                    </div>
                  )}
                </div>

                {/* Promo Code */}
                <div className="promo-section">
                  <label>
                    <FaTag /> Have a promo code?
                  </label>

                  <form
                    onSubmit={applyPromo}
                    className="promo-form"
                  >
                    <input
                      type="text"
                      placeholder="Enter promo code"
                      value={promoCode}
                      onChange={(e) =>
                        setPromoCode(e.target.value)
                      }
                      disabled={promoApplied}
                    />

                    <button
                      type="submit"
                      disabled={promoApplied}
                    >
                      {promoApplied ? "Applied" : "Apply"}
                    </button>
                  </form>

                  {promoMessage && (
                    <p
                      className={`promo-message ${
                        promoApplied
                          ? "promo-success"
                          : "promo-error"
                      }`}
                    >
                      {promoApplied && <FaCheckCircle />}
                      {promoMessage}
                    </p>
                  )}

                  <small>Try code: WELCOME10</small>
                </div>

                {/* Total */}
                <div className="summary-total">
                  <span>Total Amount</span>

                  <strong>
                    {formatPrice(total)}
                  </strong>
                </div>

                <button
                  className="checkout-btn"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout <FaArrowRight />
                </button>

                <div className="cart-payment-note">
                  <FaShieldAlt />

                  <span>
                    Your payment information is protected.
                  </span>
                </div>

                <div className="cart-shipping-note">
                  <FaTruck />

                  <div>
                    <strong>Free Shipping</strong>
                    <p>On orders above ₹2,999</p>
                  </div>
                </div>

              </aside>
            </div>
          )}
        </section>

        {/* Bottom Benefits */}
        <section className="cart-benefits">

          <div className="cart-benefit">
            <FaTruck />

            <div>
              <h4>Fast Delivery</h4>
              <p>Quick and reliable shipping</p>
            </div>
          </div>

          <div className="cart-benefit">
            <FaShieldAlt />

            <div>
              <h4>Secure Payments</h4>
              <p>Safe checkout experience</p>
            </div>
          </div>

          <div className="cart-benefit">
            <FaCheckCircle />

            <div>
              <h4>Quality Products</h4>
              <p>Products you'll love</p>
            </div>
          </div>

        </section>

      </main>
    </Layout>
  );
};

export default Cart;
