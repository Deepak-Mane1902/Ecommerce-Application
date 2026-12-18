
import React, { useEffect, useState } from "react";
import "../../styles/Header.css";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaCartArrowDown } from "react-icons/fa";

const Header = () => {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [auth, setAuth] = useState({
    token: null,
    user: null,
  });

  // Read logged-in user from localStorage
  const getAuthData = () => {
    try {
      const token = localStorage.getItem("token");
      const user = JSON.parse(localStorage.getItem("user") || "null");

      if (!token || !user) {
        return { token: null, user: null };
      }

      return { token, user };
    } catch (error) {
      console.error("Auth data error:", error);
      return { token: null, user: null };
    }
  };

  // Load authentication status and listen for login/logout
  useEffect(() => {
    const updateAuth = () => {
      setAuth(getAuthData());
    };

    updateAuth();

    window.addEventListener("authChanged", updateAuth);
    window.addEventListener("storage", updateAuth);

    return () => {
      window.removeEventListener("authChanged", updateAuth);
      window.removeEventListener("storage", updateAuth);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search:", search);
  };

  // Logout functionality
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setAuth({
      token: null,
      user: null,
    });

    setProfileOpen(false);
    setMenuOpen(false);

    window.dispatchEvent(new Event("authChanged"));

    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "active text-indigo-400 font-semibold"
      : "hover:text-indigo-300";

  const user = auth.user;

  const avatar =
    user?.avatar ||
    user?.profileImage ||
    user?.image ||
    user?.photo ||
    "";

  const userName = user?.name || "User";

  const initials = userName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  const isAdmin =
    user?.role === 1 || user?.role === "admin";

  return (
    <header className="main-header">
      <nav className="navbar-container">

        {/* Brand */}
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">E</span>
          Ecommerce
        </Link>

        {/* Mobile Menu */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`navbar-content ${menuOpen ? "show" : ""}`}>
          <ul className="navbar-links">

            <li>
              <NavLink
                to="/"
                end
                className={navLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about"
                className={navLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                About
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className={navLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </NavLink>
            </li>

            {/* Search */}
            <form className="navbar-search" onSubmit={handleSearch}>
              <input
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <button type="submit" aria-label="Search">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m16 16 4 4" />
                </svg>
              </button>
            </form>

            {/* Authentication Section */}
            {!auth.token ? (
              <>
                {/* Guest Navigation */}
                <li>
                  <NavLink
                    to="/register"
                    className={navLinkClass}
                    onClick={() => setMenuOpen(false)}
                  >
                    Register
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/login"
                    className={navLinkClass}
                    onClick={() => setMenuOpen(false)}
                  >
                    Login
                  </NavLink>
                </li>
              </>
            ) : (
              <>
                {/* Logged-in User Profile */}
                <li className="profile-menu">

                  <button
                    type="button"
                    className="profile-trigger"
                    onClick={() => setProfileOpen(!profileOpen)}
                    aria-expanded={profileOpen}
                    aria-label="Open profile menu"
                  >
                    <span className="profile-avatar">
                      {avatar ? (
                        <img
                          src={avatar}
                          alt={userName}
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        initials || "U"
                      )}
                    </span>

                    <span className="profile-name">
                      {userName.split(" ")[0]}
                    </span>

                    <span className="profile-arrow">
                      {profileOpen ? "▲" : "▼"}
                    </span>
                  </button>

                  {profileOpen && (
                    <div className="profile-dropdown">

                      <div className="profile-dropdown-info">
                        <div className="profile-avatar dropdown-avatar">
                          {avatar ? (
                            <img src={avatar} alt={userName} />
                          ) : (
                            initials || "U"
                          )}
                        </div>

                        <div>
                          <h4>{userName}</h4>
                          <p>{user.email}</p>
                          <span className="profile-role">
                            {isAdmin ? "Administrator" : "Normal User"}
                          </span>
                        </div>
                      </div>

                      <div className="profile-dropdown-divider" />

                      <Link
                        to="/profile"
                        className="profile-dropdown-link"
                        onClick={() => {
                          setProfileOpen(false);
                          setMenuOpen(false);
                        }}
                      >
                        <span>👤</span>
                        My Profile
                      </Link>

                      {isAdmin && (
                        <Link
                          to="/admin/dashboard"
                          className="profile-dropdown-link"
                          onClick={() => {
                            setProfileOpen(false);
                            setMenuOpen(false);
                          }}
                        >
                          <span>⚙️</span>
                          Admin Dashboard
                        </Link>
                      )}

                      <button
                        type="button"
                        className="profile-logout"
                        onClick={handleLogout}
                      >
                        <span>↪</span>
                        Logout
                      </button>

                    </div>
                  )}
                </li>
              </>
            )}

            {/* Cart */}
            <li>
<NavLink
  to="/cart"
  className={({ isActive }) =>
    `relative inline-flex items-center gap-2 hover:opacity-80 ${
      isActive ? "active text-indigo-400" : "text-white"
    }`
  }
  onClick={() => setMenuOpen(false)}
>
  <FaCartArrowDown size={25} />
  <span>Cart</span>
</NavLink>
            </li>

          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
