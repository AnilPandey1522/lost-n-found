// src/App.jsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx'; 
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx'; 
import LoginPage from './pages/LoginPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx'; 
import DashboardPage from './pages/DashboardPage.jsx'; 
import ReportLostPage from './pages/ReportLostPage.jsx';
import ReportFoundPage from './pages/ReportFoundPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';

// --- IMPORT THE REAL ABOUT AND CONTACT PAGES ---
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

// We can leave the rest of these stubs for now
// const AboutPage = () => <h1>About Page</h1>; // <-- Replaced
// const ContactPage = () => <h1>Contact Page</h1>; // <-- Replaced
const HowItWorksPage = () => <h1>How It Works Page</h1>;
const PrivacyPolicyPage = () => <h1>Privacy Policy Page</h1>;
const TermsOfServicePage = () => <h1>Terms of Service Page</h1>;
const ForgotPasswordPage = () => <h1>Forgot Password Page</h1>;


function App() {
  return (
    <div className="app-container">
      <Navbar /> 

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/report-lost" element={<ReportLostPage />} />
          <Route path="/report-found" element={<ReportFoundPage />} />
          <Route path="/admin-dashboard" element={<AdminDashboardPage />} />

          {/* --- THESE ROUTES ARE NOW THE REAL PAGES --- */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;