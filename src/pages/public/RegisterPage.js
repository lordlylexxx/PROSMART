import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './AuthPages.css';

const RegisterPage = () => {
  const [role, setRole] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === 'owner') {
      navigate('/register/owner');
    } else if (selectedRole === 'client') {
      navigate('/register/client');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container role-selection">
        <div className="auth-header">
          <Link to="/" className="auth-brand">
            <img src="/mainlogo.png" alt="PROSMART ESTATE" className="auth-logo" />
            <span className="brand-text">PROSMART ESTATE</span>
          </Link>
          <h1>Create Account</h1>
          <p>Select your role to get started</p>
        </div>

        <div className="role-cards">
          <button 
            className="role-card-select"
            onClick={() => handleRoleSelect('owner')}
          >
            <div className="role-card-icon owner">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
            </div>
            <h3>Owner / Agent</h3>
            <p>List properties and manage rentals</p>
            <ul>
              <li>Add unlimited properties</li>
              <li>Manage bookings</li>
              <li>Digital contracts</li>
            </ul>
            <span className="role-select-btn">Register as Owner →</span>
          </button>

          <button 
            className="role-card-select"
            onClick={() => handleRoleSelect('client')}
          >
            <div className="role-card-icon client">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <h3>Renter / Client</h3>
            <p>Search and rent properties</p>
            <ul>
              <li>Search properties</li>
              <li>Schedule viewings</li>
              <li>Digital contracts</li>
            </ul>
            <span className="role-select-btn">Register as Client →</span>
          </button>
        </div>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign In</Link></p>
        </div>
      </div>
      
      <div className="auth-side">
        <div className="auth-side-content">
          <h2>Join PROSMART ESTATE</h2>
          <p>Be part of the premier real estate management platform.</p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

