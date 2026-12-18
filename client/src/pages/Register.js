
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import "../styles/AuthPages.css";

// Backend API URL
const API_URL = (
  process.env.REACT_APP_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // Handle registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const {
      name,
      email,
      phone,
      address,
      password,
      confirmPassword,
    } = formData;

    // Validate required fields
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // Validate phone number
    if (!/^[0-9]{10}$/.test(phone.trim())) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    // Validate password
    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      // Public registration always creates a normal user.
      // Admin accounts must be created securely by an administrator.
      const registrationData = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        address: address.trim(),
        password,
      };

      console.log("Registration API:", `${API_URL}/api/auth/register`);
      console.log("Registration data:", {
        ...registrationData,
        password: "[HIDDEN]",
      });

      const response = await fetch(
        `${API_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(registrationData),
        }
      );

      // Read response safely
      const data = await response.json().catch(() => ({}));

      console.log("Registration response:", data);

      // Handle backend errors
      if (!response.ok || data.success !== true) {
        throw new Error(
          data.message ||
          data.error ||
          `Registration failed. Server returned ${response.status}.`
        );
      }

      // Registration successful
      setSuccess(
        data.message || "Account created successfully! You can now login."
      );

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        password: "",
        confirmPassword: "",
      });

      setShowPassword(false);

    } catch (err) {
      console.error("Registration Error:", err);

      if (err instanceof TypeError) {
        setError(
          "Unable to connect to the server. Please check your backend server, API URL, and CORS settings."
        );
      } else {
        setError(err.message || "Something went wrong. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <main className="auth-page">

        {/* Animated Background */}
        <div className="auth-stars">
          {Array.from({ length: 18 }).map((_, index) => (
            <span
              key={index}
              className="auth-star"
              style={{
                left: `${(index * 43 + 9) % 100}%`,
                top: `${(index * 37 + 5) % 100}%`,
                animationDelay: `${(index % 5) * 0.5}s`,
              }}
            />
          ))}
        </div>

        <section className="auth-container register-container">

          {/* Heading */}
          <div className="auth-heading">
            <span className="auth-badge">
              <span className="auth-badge-dot"></span>
              CREATE ACCOUNT
            </span>

            <h1>
              Join <span>Our Community</span>
            </h1>

            <p>
              Create your account and discover a better shopping experience.
            </p>
          </div>

          {/* Registration Card */}
          <div className="auth-card">

            <div className="auth-card-heading">
              <div className="auth-logo">E</div>
              <h2>Create Your Account</h2>
              <p>Enter your details to get started.</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="auth-alert auth-error" role="alert">
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="auth-alert auth-success" role="status">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">

              {/* Name */}
              <div className="auth-field">
                <label htmlFor="register-name">Full Name</label>

                <input
                  id="register-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>

              {/* Email */}
              <div className="auth-field">
                <label htmlFor="register-email">Email Address</label>

                <input
                  id="register-email"
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              {/* Phone */}
              <div className="auth-field">
                <label htmlFor="register-phone">Phone Number</label>

                <input
                  id="register-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your 10-digit phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  maxLength={10}
                  required
                />
              </div>

              {/* Address */}
              <div className="auth-field">
                <label htmlFor="register-address">Address</label>

                <input
                  id="register-address"
                  type="text"
                  name="address"
                  placeholder="Enter your complete address"
                  value={formData.address}
                  onChange={handleChange}
                  autoComplete="street-address"
                  required
                />
              </div>


              {/* Password */}
              <div className="auth-field">
                <label htmlFor="register-password">Password</label>

                <div className="auth-password-wrapper">
                  <input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={6}
                    required
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="auth-field">
                <label htmlFor="register-confirm-password">
                  Confirm Password
                </label>

                <input
                  id="register-confirm-password"
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="auth-submit-btn"
                disabled={isLoading}
              >
                {isLoading ? "Creating Account..." : "Create Account"}
                <span>{isLoading ? "..." : "→"}</span>
              </button>

            </form>

            {/* Login Link */}
            <div className="auth-switch">
              Already have an account?{" "}
              <Link to="/login">Login here</Link>
            </div>

          </div>

          <p className="auth-bottom-text">
            ✦ Your shopping journey starts here.
          </p>

        </section>
      </main>
    </Layout>
  );
};

export default Register;
