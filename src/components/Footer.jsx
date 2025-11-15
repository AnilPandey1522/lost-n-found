// src/components/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css'; // We'll create this file

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Column 1: About */}
        <div className="footer-column">
          <h3>Lost & Found</h3>
          <p>Connecting communities, one found item at a time.</p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/how-it-works">How It Works</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms-of-service">Terms of Service</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div className="footer-column">
          <h3>Contact</h3>
          <p>Email: LostNFound@gmail.com</p>
          <p>Phone: +011 1123 1234</p>
        </div>

      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Copyright</p>
      </div>
    </footer>
  );
}

export default Footer;