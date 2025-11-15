// src/pages/HomePage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css'; // We'll create this
import ItemCard from '../components/ItemCard.jsx'; // We'll create this

// Let's use some fake data for now.
// Later, this will come from your database.
const dummyItems = [
  {
    id: 1,
    title: 'iPhone 12',
    description: 'Found near the main library. Black case.',
    imageUrl: 'https://placehold.co/300x200/e0e0e0/555?text=Photo',
  },
  {
    id: 2,
    title: 'Keys',
    description: 'Set of 3 keys on a red keychain.',
    imageUrl: 'https://placehold.co/300x200/e0e0e0/555?text=Photo',
  },
  {
    id: 3,
    title: 'Brown Wallet',
    description: 'Leather wallet, found in the cafeteria.',
    imageUrl: 'https://placehold.co/300x200/e0e0e0/555?text=Photo',
  },
];

function HomePage() {
  return (
    <div className="homepage-container">
      
      {/* Hero Section */}
      <section className="hero-section">
        <h1>Lost something?</h1>
        <p>Find it here. Or report a found item to help others.</p>
        <div className="hero-buttons">
          <Link to="/report-lost" className="hero-btn primary">Report a Lost Item</Link>
          <Link to="/report-found" className="hero-btn secondary">Report a Found Item</Link>
        </div>
        <div className="search-bar">
          <input type="text" placeholder="Search all items..." />
          <select>
            <option value="all">All Categories</option>
            {/* Add more categories later */}
          </select>
          <button>Search</button>
        </div>
      </section>

      {/* Recently Found Items Section */}
      <section className="recent-items-section">
        <h2>Recently Found Items</h2>
        <div className="items-grid">
          {dummyItems.map((item) => (
            <ItemCard 
              key={item.id}
              title={item.title}
              description={item.description}
              imageUrl={item.imageUrl}
            />
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <h2>How It Works</h2>
        <div className="steps-container">
          <div className="step-card">
            <h3>1. Report Item</h3>
            <p>Fill out a simple form with details about the item you lost or found.</p>
          </div>
          <div className="step-card">
            <h3>2. Search & Match</h3>
            <p>Our system and community help match lost items with found ones.</p>
          </div>
          <div className="step-card">
            <h3>3. Connect Securely</h3>
            <p>We provide a secure way to message and arrange a handoff.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default HomePage;