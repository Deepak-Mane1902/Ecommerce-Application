
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import "../styles/PageNotFound.css";

const PageNotFound = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="not-found-page">

        {/* Animated Stars */}
        <div className="space-background">
          {Array.from({ length: 20 }).map((_, index) => (
            <span
              key={index}
              className={`star star-${(index % 5) + 1}`}
              style={{
                left: `${(index * 47 + 11) % 100}%`,
                top: `${(index * 31 + 7) % 100}%`,
                animationDelay: `${(index % 5) * 0.4}s`,
              }}
            />
          ))}
        </div>

        <div className="not-found-content">

          <div className="error-badge">
            <span className="error-dot"></span>
            ERROR 404
          </div>

          <h1 className="error-number">404</h1>

          {/* Astronaut Animation */}
          <div className="astronaut-container">

            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="astronaut">
              <div className="astronaut-helmet">
                <div className="helmet-glass">
                  <div className="helmet-shine"></div>
                  <div className="astronaut-eye"></div>
                </div>
              </div>

              <div className="astronaut-body">
                <div className="astronaut-chest"></div>
              </div>

              <div className="astronaut-arm arm-left"></div>
              <div className="astronaut-arm arm-right"></div>
              <div className="astronaut-leg leg-left"></div>
              <div className="astronaut-leg leg-right"></div>
            </div>

            <div className="planet planet-one"></div>
            <div className="planet planet-two"></div>

          </div>

          <h2>Oops! Page Not Found</h2>

          <p className="error-description">
            Looks like you've traveled somewhere that doesn't exist.
            The page you're looking for might have been moved,
            deleted, or never existed.
          </p>

          {/* Navigation Buttons */}
          <div className="error-buttons">

            <Link to="/" className="home-button">
              <span>⌂</span>
              Back to Home
            </Link>

            <button
              className="back-button"
              onClick={() => navigate(-1)}
            >
              Go Back
            </button>

          </div>

          <p className="error-footer">
            ✦ Don't worry, every great journey finds its way home.
          </p>

        </div>
      </div>
    </Layout>
  );
};

export default PageNotFound;
