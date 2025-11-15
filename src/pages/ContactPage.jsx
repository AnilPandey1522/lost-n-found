// src/pages/ContactPage.jsx

import React, { useState } from 'react';
import FormField from '../components/FormField.jsx'; // Reusing
import './ContactPage.css'; // We'll create this

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Feedback Form Data:', formData);
    // In a real app, you'd send this to a backend or email service
    alert('Thank you for your feedback!');
    setFormData({ name: '', email: '', subject: '', message: '' }); // Clear form
  };

  return (
    <div className="contact-container">
      <div className="contact-card">
        <h1 className="contact-title">Contact Us</h1>
        <p className="contact-subtitle">
          Have a question or some feedback? Get in touch with us.
        </p>
        
        <div className="contact-content-wrapper">
          
          {/* Column 1: Contact Info */}
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <p>
              We're here to help. You can reach us via email, phone, or by
              visiting our office (if you're in the neighborhood!).
            </p>
            <ul className="info-list">
              <li><strong>Email:</strong> LostNFound@gmail.com</li>
              <li><strong>Phone:</strong> +011 1123 1234</li>
              <li><strong>Address:</strong> 123 Main Street, Anytown, 12345</li>
            </ul>
          </div>

          {/* Column 2: Feedback Form */}
          <div className="contact-form-section">
            <h3>Send us a Message</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <FormField
                label="Your Name"
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
              <FormField
                label="Your Email"
                type="email"
                id="email"
                name="email"
                placeholder="john.doe@example.com"
                value={formData.email}
                onChange={handleChange}
              />
              <FormField
                label="Subject"
                type="text"
                id="subject"
                name="subject"
                placeholder="e.g., 'Feedback on Search', 'Partnership Inquiry'"
                value={formData.subject}
                onChange={handleChange}
              />
              <div className="form-field">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input"
                  placeholder="Your message or feedback..."
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  required
                ></textarea>
              </div>
              <button type="submit" className="contact-submit-btn">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ContactPage;