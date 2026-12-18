
import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaCheckCircle,
  FaCreditCard,
  FaLock,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaShoppingBag,
  FaShieldAlt,
  FaTruck,
} from "react-icons/fa";
import Layout from "../components/layout/Layout";
import "../styles/Checkout.css";

const demoItems = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 2499,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
  },
  {
    id: 2,
    name: "Smart Watch Series X",
    price: 1899,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
  },
];

const Checkout = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [errors, setErrors] = useState({});
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  // Demo data: replace this with your actual cart data/API.
  const cartItems = useMemo(() => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("cartItems") || "null"
      );

      return Array.isArray(savedCart) && savedCart.length > 0
        ? savedCart
        : demoItems;
    } catch {
      return demoItems;
    }
  }, []);

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const shipping = subtotal >= 2999 ? 0 : 99;
  const discount = 0;
  const total = subtotal + shipping - discount;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Street address is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.state.trim()) {
      newErrors.state = "State is required";
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Enter a valid 6-digit PIN code";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      navigate("/cart");
      return;
    }

    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setPlacingOrder(true);

    // Demo confirmation only. Connect this to your backend
    // and payment gateway before accepting real orders.
    setTimeout(() => {
      setOrderNumber(`ORD${Date.now().toString().slice(-8)}`);
      setPlacingOrder(false);
      setOrderPlaced(true);
      localStorage.removeItem("cartItems");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1200);
  };

  if (orderPlaced) {
    return (
      <Layout>
        <div className="checkout-success">
          <div className="success-animation">
            <FaCheckCircle />
          </div>

          <span className="success-eyebrow">ORDER CONFIRMED</span>
          <h1>Thank you for your order!</h1>
          <p>
            Your order has been placed successfully. We've received your
            order details.
          </p>

          <div className="success-order-number">
            <span>Order number</span>
            <strong>{orderNumber}</strong>
          </div>

          <div className="success-details">
            <div>
              <FaMapMarkerAlt />
              <span>
                Delivery to {formData.firstName} {formData.lastName}
              </span>
            </div>
            <div>
              <FaMoneyBillWave />
              <span>
                Payment:{" "}
                {paymentMethod === "cod"
                  ? "Cash on Delivery"
                  : paymentMethod === "upi"
                  ? "UPI"
                  : "Card"}
              </span>
            </div>
            <div>
              <FaTruck />
              <span>Delivery address: {formData.city}, {formData.state}</span>
            </div>
          </div>

          <div className="success-actions">
            <Link to="/" className="checkout-primary-btn">
              Continue Shopping
            </Link>
            <Link to="/cart" className="checkout-secondary-btn">
              Back to Cart
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <main className="checkout-page">
        <div className="checkout-container">

          {/* Header */}
          <div className="checkout-header">
            <div>
              <span className="checkout-eyebrow">ALMOST THERE</span>
              <h1>Secure Checkout<span>.</span></h1>
              <p>Complete your details and get your order delivered.</p>
            </div>

            <div className="checkout-secure">
              <FaLock />
              <span>Secure Checkout</span>
            </div>
          </div>

          {/* Steps */}
          <div className="checkout-steps">
            <div className="checkout-step completed">
              <span><FaCheckCircle /></span>
              <div>
                <strong>Shopping Cart</strong>
                <small>Items selected</small>
              </div>
            </div>

            <div className="checkout-step-line active" />

            <div className="checkout-step active">
              <span>02</span>
              <div>
                <strong>Checkout</strong>
                <small>Delivery details</small>
              </div>
            </div>

            <div className="checkout-step-line" />

            <div className="checkout-step">
              <span>03</span>
              <div>
                <strong>Confirmation</strong>
                <small>Order complete</small>
              </div>
            </div>
          </div>

          <form onSubmit={handlePlaceOrder} noValidate>
            <div className="checkout-layout">

              {/* Left side */}
              <div className="checkout-main">

                {/* Contact */}
                <section className="checkout-card">
                  <div className="checkout-section-heading">
                    <div className="checkout-section-icon">
                      <FaShoppingBag />
                    </div>
                    <div>
                      <h2>Contact Information</h2>
                      <p>Where should we send your order updates?</p>
                    </div>
                  </div>

                  <div className="checkout-form-grid">
                    <div className="checkout-field full-width">
                      <label>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="example@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? "input-error" : ""}
                      />
                      {errors.email && <small>{errors.email}</small>}
                    </div>

                    <div className="checkout-field full-width">
                      <label>Mobile Number</label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="10-digit mobile number"
                        maxLength="10"
                        value={formData.phone}
                        onChange={handleChange}
                        className={errors.phone ? "input-error" : ""}
                      />
                      {errors.phone && <small>{errors.phone}</small>}
                    </div>
                  </div>
                </section>

                {/* Address */}
                <section className="checkout-card">
                  <div className="checkout-section-heading">
                    <div className="checkout-section-icon">
                      <FaMapMarkerAlt />
                    </div>
                    <div>
                      <h2>Delivery Address</h2>
                      <p>Enter the address where you want your order delivered.</p>
                    </div>
                  </div>

                  <div className="checkout-form-grid">
                    <div className="checkout-field">
                      <label>First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        placeholder="First name"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={errors.firstName ? "input-error" : ""}
                      />
                      {errors.firstName && <small>{errors.firstName}</small>}
                    </div>

                    <div className="checkout-field">
                      <label>Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Last name"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={errors.lastName ? "input-error" : ""}
                      />
                      {errors.lastName && <small>{errors.lastName}</small>}
                    </div>

                    <div className="checkout-field full-width">
                      <label>Street Address</label>
                      <input
                        type="text"
                        name="address"
                        placeholder="House number, street name, area"
                        value={formData.address}
                        onChange={handleChange}
                        className={errors.address ? "input-error" : ""}
                      />
                      {errors.address && <small>{errors.address}</small>}
                    </div>

                    <div className="checkout-field full-width">
                      <label>Apartment / Landmark <span>(Optional)</span></label>
                      <input
                        type="text"
                        name="apartment"
                        placeholder="Apartment, floor, landmark"
                        value={formData.apartment}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="checkout-field">
                      <label>City</label>
                      <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleChange}
                        className={errors.city ? "input-error" : ""}
                      />
                      {errors.city && <small>{errors.city}</small>}
                    </div>

                    <div className="checkout-field">
                      <label>State</label>
                      <input
                        type="text"
                        name="state"
                        placeholder="State"
                        value={formData.state}
                        onChange={handleChange}
                        className={errors.state ? "input-error" : ""}
                      />
                      {errors.state && <small>{errors.state}</small>}
                    </div>

                    <div className="checkout-field full-width">
                      <label>PIN Code</label>
                      <input
                        type="text"
                        name="pincode"
                        placeholder="6-digit PIN code"
                        maxLength="6"
                        value={formData.pincode}
                        onChange={handleChange}
                        className={errors.pincode ? "input-error" : ""}
                      />
                      {errors.pincode && <small>{errors.pincode}</small>}
                    </div>
                  </div>
                </section>

                {/* Payment */}
                <section className="checkout-card">
                  <div className="checkout-section-heading">
                    <div className="checkout-section-icon">
                      <FaCreditCard />
                    </div>
                    <div>
                      <h2>Payment Method</h2>
                      <p>Choose how you'd like to pay.</p>
                    </div>
                  </div>

                  <div className="payment-options">
                    <label
                      className={`payment-option ${
                        paymentMethod === "cod" ? "selected" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={() => setPaymentMethod("cod")}
                      />
                      <span className="payment-option-icon"><FaMoneyBillWave /></span>
                      <span className="payment-option-text">
                        <strong>Cash on Delivery</strong>
                        <small>Pay when your order arrives</small>
                      </span>
                      <span className="payment-radio" />
                    </label>

                    <label
                      className={`payment-option ${
                        paymentMethod === "upi" ? "selected" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="upi"
                        checked={paymentMethod === "upi"}
                        onChange={() => setPaymentMethod("upi")}
                      />
                      <span className="payment-option-icon"><FaCreditCard /></span>
                      <span className="payment-option-text">
                        <strong>UPI Payment</strong>
                        <small>Google Pay, PhonePe, Paytm</small>
                      </span>
                      <span className="payment-radio" />
                    </label>

                    <label
                      className={`payment-option ${
                        paymentMethod === "card" ? "selected" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={() => setPaymentMethod("card")}
                      />
                      <span className="payment-option-icon"><FaCreditCard /></span>
                      <span className="payment-option-text">
                        <strong>Credit / Debit Card</strong>
                        <small>Visa, Mastercard and more</small>
                      </span>
                      <span className="payment-radio" />
                    </label>
                  </div>

                  {paymentMethod !== "cod" && (
                    <p className="payment-demo-note">
                      Online payment is not connected yet. A payment gateway
                      must be integrated before accepting UPI or card payments.
                    </p>
                  )}
                </section>
              </div>

              {/* Right side summary */}
              <aside className="checkout-summary">
                <div className="summary-heading">
                  <div>
                    <h2>Your Order</h2>
                    <p>{cartItems.length} item(s) in your cart</p>
                  </div>
                  <Link to="/cart">Edit</Link>
                </div>

                <div className="checkout-items">
                  {cartItems.map((item, index) => (
                    <div className="checkout-product" key={item.id || item._id || index}>
                      <div className="checkout-product-image">
                        <img
                          src={item.image || item.images?.[0] || ""}
                          alt={item.name || item.title || "Product"}
                        />
                        <span>{item.quantity || 1}</span>
                      </div>

                      <div className="checkout-product-info">
                        <strong>{item.name || item.title}</strong>
                        <small>Qty: {item.quantity || 1}</small>
                      </div>

                      <strong className="checkout-product-price">
                        ₹{(
                          Number(item.price || 0) *
                          Number(item.quantity || 1)
                        ).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="summary-divider" />

                <div className="summary-row">
                  <span>Subtotal</span>
                  <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
                </div>

                <div className="summary-row">
                  <span>Shipping</span>
                  <strong className={shipping === 0 ? "free-shipping" : ""}>
                    {shipping === 0 ? "FREE" : `₹${shipping}`}
                  </strong>
                </div>

                <div className="summary-row">
                  <span>Discount</span>
                  <strong className="discount-value">
                    -₹{discount.toLocaleString("en-IN")}
                  </strong>
                </div>

                <div className="summary-divider" />

                <div className="summary-total">
                  <span>Total Amount</span>
                  <strong>₹{total.toLocaleString("en-IN")}</strong>
                </div>

                <p className="tax-note">Inclusive of applicable taxes.</p>

                <button
                  type="submit"
                  className="place-order-btn"
                  disabled={placingOrder || cartItems.length === 0}
                >
                  {placingOrder ? (
                    <>
                      <span className="checkout-spinner" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Place Order <span>₹{total.toLocaleString("en-IN")}</span>
                    </>
                  )}
                </button>

                <div className="checkout-trust">
                  <div><FaLock /> Secure checkout</div>
                  <div><FaShieldAlt /> Your data is protected</div>
                </div>

                <div className="checkout-delivery-note">
                  <FaTruck />
                  <div>
                    <strong>Free delivery over ₹2,999</strong>
                    <span>Shipping charges are calculated automatically.</span>
                  </div>
                </div>
              </aside>
            </div>
          </form>

          <Link to="/cart" className="back-to-cart">
            <FaArrowLeft /> Back to shopping cart
          </Link>

        </div>
      </main>
    </Layout>
  );
};

export default Checkout;
