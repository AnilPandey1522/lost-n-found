// src/components/Navbar.jsx

import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation
import './Navbar.css'; // Import the CSS file for styling

function Navbar() {
  // Based on your wireframes, you have two types of navbars:
  // 1. Logged-out (Home, About, Contact, Login, Sign Up)
  // 2. Logged-in (Home, About, Contact, Profile)
  
  // For now, let's build the logged-out version.
  // We'll add logic to switch between them later.

  const isLoggedIn = false; // We'll make this dynamic later

  return (
    <nav className="navbar">
      <div className="navbar-container">
        
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          LostNFound
        </Link>

        {/* Navigation Links */}
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link">
              About
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link">
              Contact Us
            </Link>
          </li>
        </ul>

        {/* Auth Buttons / Profile Icon */}
        <div className="nav-auth">
          {/* This is a simple conditional render.
              If isLoggedIn is true, show Profile.
              If false, show Login/Sign Up.
          */}
          {isLoggedIn ? (
            <Link to="/dashboard" className="nav-link profile-link">
              Profile
            </Link>
          ) : (
            <>
              <Link to="/login" className="nav-link nav-btn-login">
                Login
              </Link>
              <Link to="/signup" className="nav-link nav-btn-signup">
                Sign Up
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;