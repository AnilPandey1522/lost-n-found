// src/pages/AdminDashboardPage.jsx

import React from 'react';
import './AdminDashboardPage.css'; // We'll create this

// --- FAKE DATA ---
// This would come from your database
const adminProfile = {
  name: 'Admin ABC',
  email: 'EMAIL@GMAIL.COM',
  userId: 'USER ID 123456789012',
};

const allReportedItems = [
  { id: 1, title: 'Found: Black Wallet', user: 'user1@gmail.com', location: 'Park' },
  { id: 2, title: 'Lost: Red Scarf', user: 'user2@gmail.com', location: 'Library' },
  { id: 3, title: 'Found: Airpods Case', user: 'user3@gmail.com', location: 'Cafeteria' },
];

const allUsers = [
  { id: 'u1', name: 'User 1', email: 'user1@gmail.com' },
  { id: 'u2', name: 'User 2', email: 'user2@gmail.com' },
  { id: 'u3', name: 'User 3', email: 'user3@gmail.com' },
];
// --- END FAKE DATA ---

function AdminDashboardPage() {
  return (
    <div className="admin-dashboard-container">
      
      {/* Section 1: Admin Profile */}
      <section className="admin-card admin-profile-card">
        <h2 className="admin-card-title">Admin Profile</h2>
        <div className="admin-profile-info">
          <p><strong>Name:</strong> {adminProfile.name}</p>
          <p><strong>Email:</strong> {adminProfile.email}</p>
          <p><strong>User ID:</strong> {adminProfile.userId}</p>
        </div>
        <button className="admin-btn">Edit Profile</button>
      </section>

      {/* Section 2: Item Management */}
      <section className="admin-card admin-item-management">
        <h2 className="admin-card-title">Item Management</h2>
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Reported By</th>
                <th>Location</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {allReportedItems.map(item => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.user}</td>
                  <td>{item.location}</td>
                  <td>
                    <button className="admin-btn-small">View</button>
                    <button className="admin-btn-small btn-danger">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: User Management */}
      <section className="admin-card admin-user-management">
        <h2 className="admin-card-title">User Management</h2>
        <div className="admin-user-grid">
          {allUsers.map(user => (
            <div key={user.id} className="admin-user-card">
              <p><strong>{user.name}</strong></p>
              <p>{user.email}</p>
              <div className="admin-user-actions">
                <button className="admin-btn-small">View</button>
                <button className="admin-btn-small btn-danger">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default AdminDashboardPage;