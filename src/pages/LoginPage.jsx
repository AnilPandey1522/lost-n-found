// src/pages/LoginPage.jsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField.jsx'; // Import our new component
import './AuthForm.css'; // Import the shared CSS

function LoginPage() {
  // Use 'useState' to manage form data
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // Handle changes in the input fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Later, we'll send this data to our backend
    console.log('Login Form Data:', formData);
    // For now, just log it to the console
  };

  return (
    <div className="auth-container">
      <div className="auth-form-box">
        <h1 className="auth-title">Login</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          
          <FormField
            label="Email"
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={handleChange}
          />
          
          <FormField
            label="Password"
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
          />

          <div className="forgot-password">
            <Link to="/forgot-password">Forgot password?</Link>
          </div>
          
          <button type="submit" className="auth-button">
            Login
          </button>

        </form>
        <div className="auth-links">
          <p>Need an account? <Link to="/signup">Sign Up</Link></p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;