
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import "../styles/AuthPages.css";

const Login = () => {
  const navigate = useNavigate();

  const API_URL = (
    process.env.REACT_APP_API_URL || "http://localhost:5000"
  ).replace(/\/$/, "");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Invalid email or password.");
      }

      if (!data.token) {
        throw new Error("Login successful, but authentication token is missing.");
      }

      // Store authentication details
localStorage.setItem("token", data.token);
localStorage.setItem("user", JSON.stringify(data.user));

// Notify Header that the user has logged in
window.dispatchEvent(new Event("authChanged"));

setSuccess("Login successful! Redirecting...");

setTimeout(() => {
  navigate("/");
}, 1000);
      setSuccess("Login successful! Redirecting...");

      // Redirect after successful login
      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (err) {
      console.error("Login Error:", err);

      setError(
        err.message || "Login failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <main className="auth-page">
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

        <section className="auth-container login-container">
          <div className="auth-heading">
            <span className="auth-badge">
              <span className="auth-badge-dot"></span>
              WELCOME BACK
            </span>

            <h1>
              Welcome <span>Back!</span>
            </h1>

            <p>
              Sign in to continue exploring your favorite products.
            </p>
          </div>

          <div className="auth-card login-card">
            <div className="auth-card-heading">
              <div className="auth-logo">E</div>
              <h2>Login to Your Account</h2>
              <p>Enter your credentials to access your account.</p>
            </div>

            {error && (
              <div className="auth-alert auth-error">
                {error}
              </div>
            )}

            {success && (
              <div className="auth-alert auth-success">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="auth-field">
                <label htmlFor="login-email">
                  Email Address
                </label>

                <input
                  id="login-email"
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="login-password">
                  Password
                </label>

                <div className="auth-password-wrapper">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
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

              <div className="auth-form-options">
                <Link to="/forgot-password">
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={isLoading}
              >
                {isLoading ? "Signing In..." : "Login"}
                <span>→</span>
              </button>
            </form>

            <div className="auth-switch">
              Don't have an account?{" "}
              <Link to="/register">Create Account</Link>
            </div>
          </div>

          <p className="auth-bottom-text">
            ✦ Great to have you back.
          </p>
        </section>
      </main>
    </Layout>
  );
};

export default Login;
