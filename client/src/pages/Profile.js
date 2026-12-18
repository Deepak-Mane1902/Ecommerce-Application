
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaEdit,
  FaShoppingBag,
  FaHeart,
  FaShieldAlt,
  FaSignOutAlt,
  FaCamera,
  FaRedo,
} from "react-icons/fa";

import Layout from "../components/layout/Layout";
import "../styles/Profile.css";

const API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000";

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch actual user information from MongoDB
  const fetchProfile = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/auth/profile`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const contentType = response.headers.get("content-type");

      if (!contentType || !contentType.includes("application/json")) {
        const responseText = await response.text();

        throw new Error(
          `Expected JSON but received another response. Status: ${
            response.status
          }. ${responseText.slice(0, 120)}`
        );
      }

      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.dispatchEvent(new Event("authChanged"));

        navigate("/login", { replace: true });
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to fetch profile.");
      }

      if (!data.user) {
        throw new Error("User information was not returned by the server.");
      }

      setUser(data.user);

      // Keep local user data synchronized
      localStorage.setItem("user", JSON.stringify(data.user));

      window.dispatchEvent(new Event("authChanged"));

    } catch (err) {
      console.error("Profile Fetch Error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("authChanged"));

    navigate("/login", { replace: true });
  };

  // Loading screen
  if (loading) {
    return (
      <Layout>
        <div className="profile-loading">
          <div className="profile-spinner" />
          <p>Loading your profile...</p>
        </div>
      </Layout>
    );
  }

  // Error screen
  if (error || !user) {
    return (
      <Layout>
        <main className="profile-page">
          <div className="profile-container">
            <div className="profile-loading">
              <h2>Unable to load profile</h2>
              <p>{error || "User information is unavailable."}</p>

              <button
                type="button"
                className="profile-edit-button"
                onClick={fetchProfile}
              >
                <FaRedo /> Try Again
              </button>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  const avatar =
    user.avatar ||
    user.profileImage ||
    user.image ||
    user.photo ||
    "";

  const initial =
    user.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  const isAdmin = user.role === 1 || user.role === "admin";

  return (
    <Layout>
      <main className="profile-page">
        <div className="profile-container">

          {/* Page Heading */}
          <div className="profile-page-heading">
            <div>
              <span className="profile-eyebrow">MY ACCOUNT</span>

              <h1>
                My Profile<span>.</span>
              </h1>

              <p>
                Manage your personal information and account settings.
              </p>
            </div>

            <div className="profile-secure-badge">
              <FaShieldAlt />
              Your account
            </div>
          </div>

          {/* Profile Hero */}
          <section className="profile-hero">
            <div className="profile-cover" />

            <div className="profile-hero-content">
              <div className="profile-avatar">
                {avatar ? (
                  <img
                    src={avatar}
                    alt={user.name || "Profile"}
                  />
                ) : (
                  <span>{initial}</span>
                )}

                <div className="profile-avatar-camera">
                  <FaCamera />
                </div>
              </div>

              <div className="profile-hero-info">
                <h2>{user.name || "Your Name"}</h2>

                <p>{user.email || "No email available"}</p>

                <span className="profile-member-tag">
                  <FaUser />
                  {isAdmin ? "Administrator" : "Customer Account"}
                </span>
              </div>

              <Link
                to="/edit-profile"
                className="profile-edit-button"
              >
                <FaEdit />
                Edit Profile
              </Link>
            </div>
          </section>

          {/* Profile Information */}
          <div className="profile-content-grid">

            {/* Personal Details */}
            <section className="profile-details-card">
              <div className="profile-card-heading">
                <div>
                  <h2>Personal Information</h2>
                  <p>Your latest account details</p>
                </div>

                <div className="profile-heading-icon">
                  <FaUser />
                </div>
              </div>

              <div className="profile-information-list">

                <div className="profile-information-item">
                  <div className="profile-information-icon">
                    <FaUser />
                  </div>

                  <div>
                    <span>Full Name</span>
                    <strong>
                      {user.name || "Not provided"}
                    </strong>
                  </div>
                </div>

                <div className="profile-information-item">
                  <div className="profile-information-icon">
                    <FaEnvelope />
                  </div>

                  <div>
                    <span>Email Address</span>
                    <strong>
                      {user.email || "Not provided"}
                    </strong>
                  </div>
                </div>

                <div className="profile-information-item">
                  <div className="profile-information-icon">
                    <FaPhone />
                  </div>

                  <div>
                    <span>Phone Number</span>
                    <strong>
                      {user.phone || "Not provided"}
                    </strong>
                  </div>
                </div>

                <div className="profile-information-item">
                  <div className="profile-information-icon">
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <span>Delivery Address</span>
                    <strong>
                      {user.address || "Not provided"}
                    </strong>
                  </div>
                </div>

              </div>
            </section>

            {/* Sidebar */}
            <aside className="profile-sidebar">

              {/* Quick Access */}
              <div className="profile-shortcuts-card">
                <h2>Quick Access</h2>

                <p>Manage your shopping activities.</p>

                <Link
                  to="/orders"
                  className="profile-shortcut"
                >
                  <span className="profile-shortcut-icon">
                    <FaShoppingBag />
                  </span>

                  <span>
                    <strong>My Orders</strong>
                    <small>Track your purchases</small>
                  </span>

                  <span className="profile-shortcut-arrow">
                    ›
                  </span>
                </Link>

                <Link
                  to="/wishlist"
                  className="profile-shortcut"
                >
                  <span className="profile-shortcut-icon">
                    <FaHeart />
                  </span>

                  <span>
                    <strong>My Wishlist</strong>
                    <small>Your saved products</small>
                  </span>

                  <span className="profile-shortcut-arrow">
                    ›
                  </span>
                </Link>

                <Link
                  to="/cart"
                  className="profile-shortcut"
                >
                  <span className="profile-shortcut-icon">
                    <FaShoppingBag />
                  </span>

                  <span>
                    <strong>My Cart</strong>
                    <small>Continue shopping</small>
                  </span>

                  <span className="profile-shortcut-arrow">
                    ›
                  </span>
                </Link>
              </div>

              {/* Logout */}
              <div className="profile-logout-card">
                <div className="profile-logout-icon">
                  <FaSignOutAlt />
                </div>

                <div>
                  <h3>Sign out</h3>
                  <p>Want to leave your account?</p>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                >
                  Logout <FaSignOutAlt />
                </button>
              </div>

            </aside>
          </div>

        </div>
      </main>
    </Layout>
  );
};

export default Profile;
