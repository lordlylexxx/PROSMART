import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './AuthPages.css';

const ClientRegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '',
    preferredLocation: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        budget: formData.budget,
        preferredLocation: formData.preferredLocation,
        role: 'client',
        savedUnits: [],
        password: formData.password
      });
      navigate('/client/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container auth-container-sm">
        <div className="auth-header">
          <Link to="/" className="auth-brand">
            <img src="/mainlogo.png" alt="PROSMART ESTATE" className="auth-logo" />
            <span className="brand-text">PROSMART ESTATE</span>
          </Link>
          <h1>Client Registration</h1>
          <p>Create your renter/client account</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <div className="alert alert-error">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="15" y1="9" x2="9" y2="15"></line>
                <line x1="9" y1="9" x2="15" y2="15"></line>
              </svg>
              {error}
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-input"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                name="phone"
                className="form-input"
                placeholder="+1 234 567 8900"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Budget Range</label>
              <select
                name="budget"
                className="form-select"
                value={formData.budget}
                onChange={handleChange}
                required
              >
                <option value="">Select budget</option>
                <option value="₱15,000 - ₱25,000">₱15,000 - ₱25,000</option>
                <option value="₱25,000 - ₱35,000">₱25,000 - ₱35,000</option>
                <option value="₱35,000 - ₱50,000">₱35,000 - ₱50,000</option>
                <option value="₱50,000 - ₱75,000">₱50,000 - ₱75,000</option>
                <option value="₱75,000 - ₱100,000">₱75,000 - ₱100,000</option>
                <option value="₱100,000+">₱100,000+</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Preferred Location</label>
              <select
                name="preferredLocation"
                className="form-select"
                value={formData.preferredLocation}
                onChange={handleChange}
                required
              >
                <option value="">Select location</option>
                <option value="Makati">Makati</option>
                <option value="BGC Taguig">BGC Taguig</option>
                <option value="Paranaque">Paranaque</option>
                <option value="Pasay">Pasay</option>
                <option value="Mandaluyong">Mandaluyong</option>
                <option value="Ortigas">Ortigas</option>
                <option value="Quezon City">Quezon City</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-input"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-input"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-lg btn-full"
            disabled={loading}
          >
            {loading ? <span className="spinner spinner-sm"></span> : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign In</Link></p>
        </div>
      </div>
      
      <div className="auth-side">
        <div className="auth-side-content">
          <h2>Find Your Dream Home</h2>
          <p>Create your client account to start searching for your perfect rental property.</p>
          <ul className="auth-side-list">
            <li>Browse thousands of properties</li>
            <li>Save your favorite listings</li>
            <li>Schedule property viewings</li>
            <li>Digital lease signing</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ClientRegisterPage;

