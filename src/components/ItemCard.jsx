// src/components/ItemCard.jsx

import React from 'react';
import './ItemCard.css';

// This component takes 'props' (properties) so we can reuse it
// We 'de-structure' them: { title, description, imageUrl }
function ItemCard({ title, description, imageUrl }) {
  return (
    <div className="item-card">
      <div className="card-image">
        <img src={imageUrl} alt={title} />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <button className="card-button">More Info</button>
      </div>
    </div>
  );
}

// --- THIS IS THE CRUCIAL LINE ---
// Make sure this line exists at the bottom of your file.
export default ItemCard;