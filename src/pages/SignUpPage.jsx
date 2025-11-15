// src/pages/SignUpPage.jsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField.jsx'; // Reusing our component
import './AuthForm.css'; // Reusing our CSS

function SignUpPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple frontend validation
    if (formData.password !== formData.confirmPassword) {
      console.error("Passwords do not match!");
      // We'll show a real error message to the user later
      return; 
    }
    // Later, we'll send this to our backend
    console.log('Sign Up Form Data:', formData);
  };

  return (
    <div className="auth-container">
      <div className="auth-form-box">
        <h1 className="auth-title">Create Account</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          
          <FormField
            label="Username"
            type="text"
            id="username"
            name="username"
            placeholder="Choose a username"
            value={formData.username}
            onChange={handleChange}
          />
          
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
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
          />

          <FormField
            label="Confirm Password"
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          
          <button type="submit" className="auth-button">
            Create Account
          </button>

        </form>
        <div className="auth-links">
          <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage;