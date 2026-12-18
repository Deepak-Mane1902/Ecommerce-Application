
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaSave,
  FaArrowLeft,
  FaCheckCircle,
  FaShieldAlt,
} from "react-icons/fa";

import Layout from "../components/layout/Layout";
import "../styles/EditProfile.css";

const API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000";

const EditProfile = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");

  // Fetch actual profile from MongoDB
  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await fetch(`${API_URL}/api/auth/profile`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login", { replace: true });
          return;
        }

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to fetch profile");
        }

        const user = data.user;

        setFormData({
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          address: user.address || "",
        });

        localStorage.setItem("user", JSON.stringify(user));
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // Update actual MongoDB record
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.name.trim() || !formData.email.trim()) {
      setError("Name and email are required.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Profile update failed");
      }

      // Update UI and local cache with the MongoDB response
      setFormData({
        name: data.user.name || "",
        email: data.user.email || "",
        phone: data.user.phone || "",
        address: data.user.address || "",
      });

      localStorage.setItem("user", JSON.stringify(data.user));

      window.dispatchEvent(new Event("authChanged"));

      setSuccess("Your profile has been updated successfully!");

      setTimeout(() => {
        navigate("/profile");
      }, 1300);
    } catch (err) {
      setError(err.message || "Unable to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="edit-profile-loading">
          <div className="edit-profile-spinner" />
          <h3>Loading your profile...</h3>
          <p>Fetching your latest account information</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <main className="edit-profile-page">
        <div className="edit-profile-container">

          <Link to="/profile" className="edit-back-link">
            <FaArrowLeft /> Back to My Profile
          </Link>

          <div className="edit-profile-heading">
            <span>ACCOUNT SETTINGS</span>
            <h1>Edit Your Profile<span>.</span></h1>
            <p>Keep your personal information up to date.</p>
          </div>

          <div className="edit-profile-card">

            <div className="edit-profile-card-header">
              <div className="edit-profile-header-icon">
                <FaUser />
              </div>

              <div>
                <h2>Personal Information</h2>
                <p>Your changes will be saved to your account.</p>
              </div>
            </div>

            {error && (
              <div className="edit-alert edit-alert-error">
                {error}
              </div>
            )}

            {success && (
              <div className="edit-alert edit-alert-success">
                <FaCheckCircle /> {success}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="edit-profile-fields">

                <div className="edit-profile-field">
                  <label>Full Name</label>
                  <div className="edit-input-wrapper">
                    <FaUser />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                <div className="edit-profile-field">
                  <label>Email Address</label>
                  <div className="edit-input-wrapper">
                    <FaEnvelope />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="edit-profile-field">
                  <label>Phone Number</label>
                  <div className="edit-input-wrapper">
                    <FaPhone />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                <div className="edit-profile-field">
                  <label>Address</label>
                  <div className="edit-input-wrapper edit-address-wrapper">
                    <FaMapMarkerAlt />
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter your complete address"
                      rows="4"
                    />
                  </div>
                </div>

              </div>

              <div className="edit-profile-security">
                <FaShieldAlt />
                <span>
                  Your account role and password cannot be changed from this form.
                </span>
              </div>

              <div className="edit-profile-actions">
                <Link to="/profile" className="edit-cancel-btn">
                  Cancel
                </Link>

                <button
                  type="submit"
                  className="edit-save-btn"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <span className="edit-button-spinner" />
                      Saving Changes...
                    </>
                  ) : (
                    <>
                      <FaSave /> Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          <p className="edit-profile-footer">
            <FaShieldAlt /> Your profile information is securely updated through your account.
          </p>

        </div>
      </main>
    </Layout>
  );
};

export default EditProfile;
