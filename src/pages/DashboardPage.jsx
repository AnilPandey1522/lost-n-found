// src/pages/DashboardPage.jsx

import React, { useState } from 'react'; // Import useState
import { Link } from 'react-router-dom';
import './DashboardPage.css'; // We'll create this
import ItemCard from '../components/ItemCard.jsx'; // Reusing our component!

// FAKE DATA: This is what you'd get from your database
// Note the new 'status' property
const myReportedItems = [
  {
    id: 1,
    title: 'Found: Black Wallet',
    description: 'Found in the park near the fountain.',
    imageUrl: 'https://placehold.co/300x200/e0e0e0/555?text=Wallet',
    status: 'found',
  },
  {
    id: 2,
    title: 'Lost: Red Scarf',
    description: 'Lost in the library, 3rd floor.',
    imageUrl: 'https://placehold.co/300x200/e0e0e0/555?text=Scarf',
    status: 'lost',
  },
  {
    id: 3,
    title: 'Claimed: Set of Keys',
    description: 'Honda car keys. Claimed by owner.',
    imageUrl: 'https://placehold.co/300x200/e0e0e0/555?text=Keys',
    status: 'claimed',
  },
  {
    id: 4,
    title: 'Found: Airpods Case',
    description: 'Empty white Airpods Pro case.',
    imageUrl: 'https://placehold.co/300x200/e0e0e0/555?text=Airpods',
    status: 'found',
  },
];

function DashboardPage() {
  // --- React State ---
  // We use state to track which tab is currently active.
  // 'all' is the default value.
  const [activeTab, setActiveTab] = useState('all');

  // --- Filtering Logic ---
  // This filters our items based on the activeTab
  const filteredItems = myReportedItems.filter(item => {
    if (activeTab === 'all') {
      return true; // Show all items
    }
    return item.status === activeTab; // Show items that match the tab
  });

  return (
    <div className="dashboard-container">
      {/* Welcome Header */}
      <header className="dashboard-header">
        <h2>Welcome Back, User!</h2>
        <div className="dashboard-actions">
          <Link to="/report-lost" className="dash-btn primary">
            Report a Lost Item
          </Link>
          <Link to="/report-found" className="dash-btn secondary">
            Report a Found Item
          </Link>
        </div>
      </header>

      {/* Items Section */}
      <section className="dashboard-content">
        <h3>My Reported Items</h3>
        
        {/* TABS */}
        <div className="dashboard-tabs">
          <button
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All
          </button>
          <button
            className={`tab-btn ${activeTab === 'lost' ? 'active' : ''}`}
            onClick={() => setActiveTab('lost')}
          >
            Lost
          </button>
          <button
            className={`tab-btn ${activeTab === 'found' ? 'active' : ''}`}
            onClick={() => setActiveTab('found')}
          >
            Found
          </button>
          <button
            className={`tab-btn ${activeTab === 'claimed' ? 'active' : ''}`}
            onClick={() => setActiveTab('claimed')}
          >
            Claimed
          </button>
        </div>

        {/* ITEMS GRID */}
        <div className="items-grid">
          {/* We map over the FILTERED items */}
          {filteredItems.length > 0 ? (
            filteredItems.map(item => (
              <ItemCard
                key={item.id}
                title={item.title}
                description={item.description}
                imageUrl={item.imageUrl}
              />
            ))
          ) : (
            <p className="empty-message">You have no items in this category.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;