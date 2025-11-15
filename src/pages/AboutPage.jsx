// src/pages/AboutPage.jsx

import React from 'react';
import './AboutPage.css'; // We'll create this

function AboutPage() {
  return (
    <div className="about-container">
      <div className="about-card">
        <h1 className="about-title">About LostNFound</h1>
        
        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            We believe that what's lost can be found. Our mission is to provide a simple, 
            centralized, and community-driven platform to help reunite people with their 
            lost items. We aim to turn the frustration of losing something into a 
            hopeful experience of recovery.
          </p>
        </section>

        <section className="about-section">
          <h2>What We Do</h2>
          <p>
            LostNFound is a public database where anyone can post an item they've
            lost or an item they've found. Our system works to match items based
            on categories, locations, and descriptions, helping to connect the 
            finder with the owner in a safe and secure way.
          </p>
        </section>

        <section className="about-section">
          <h2>How It Works</h2>
          <div className="steps-container-about">
            <div className="step-card-about">
              <h3>1. Report Item</h3>
              <p>Fill out a simple form with details about the item you lost or found.</p>
            </div>
            <div className="step-card-about">
              <h3>2. Search & Match</h3>
              <p>Our system and community help match lost items with found ones.</p>
            </div>
            <div className="step-card-about">
              <h3>3. Connect Securely</h3>
              <p>We provide a secure way to message and arrange a handoff.</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

export default AboutPage;