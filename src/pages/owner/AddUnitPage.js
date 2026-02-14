import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import '../dashboard/Dashboard.css';

const AddUnitPage = () => {
  const { user } = useAuth();
  const { addUnit } = useData();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    type: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    description: '',
    features: [],
    availability: 'available'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError('');
  };

  const handleFeatureChange = (feature) => {
    const features = formData.features.includes(feature)
      ? formData.features.filter(f => f !== feature)
      : [...formData.features, feature];
    setFormData({ ...formData, features });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await addUnit({
        ...formData,
        ownerId: user.id,
        price: parseFloat(formData.price),
        bedrooms: parseInt(formData.bedrooms),
        bathrooms: parseInt(formData.bathrooms),
        area: parseInt(formData.area)
      });
      setSuccess(true);
      setTimeout(() => {
        navigate('/owner/units');
      }, 1500);
    } catch (err) {
      setError('Failed to add unit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const featureOptions = [
    'Gym', 'Pool', 'Parking', '24/7 Security', 'Elevator', 
    'Laundry', 'Pet Friendly', 'Balcony', 'Dishwasher', 
    'Central AC', 'Hardwood Floors', 'Doorman'
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Add New Unit</h1>
          <p>List a new property for rent</p>
        </div>
      </div>

      <div className="form-container">
        {success && (
          <div className="alert alert-success">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            Unit submitted successfully! Status: Under Review. Redirecting...
          </div>
        )}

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

        <form onSubmit={handleSubmit} className="unit-form">
          <div className="form-section">
            <h3>Basic Information</h3>
            
            <div className="form-group">
              <label className="form-label">Property Title</label>
              <input
                type="text"
                name="title"
                className="form-input"
                placeholder="e.g., Luxury Penthouse in Downtown"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                name="location"
                className="form-input"
                placeholder="Full address"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Property Type</label>
                <select
                  name="type"
                  className="form-select"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select type</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Studio">Studio</option>
                  <option value="House">House</option>
                  <option value="Condo">Condo</option>
                  <option value="Townhouse">Townhouse</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Monthly Rent ($)</label>
                <input
                  type="number"
                  name="price"
                  className="form-input"
                  placeholder="e.g., 2500"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Property Details</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Bedrooms</label>
                <select
                  name="bedrooms"
                  className="form-select"
                  value={formData.bedrooms}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5+">5+</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Bathrooms</label>
                <select
                  name="bathrooms"
                  className="form-select"
                  value={formData.bathrooms}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Area (sq ft)</label>
                <input
                  type="number"
                  name="area"
                  className="form-input"
                  placeholder="e.g., 1200"
                  value={formData.area}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                className="form-textarea"
                placeholder="Describe the property..."
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-section">
            <h3>Amenities</h3>
            <div className="features-grid">
              {featureOptions.map(feature => (
                <label key={feature} className="feature-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.features.includes(feature)}
                    onChange={() => handleFeatureChange(feature)}
                  />
                  <span className="checkbox-label">{feature}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => navigate('/owner/dashboard')}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? <span className="spinner spinner-sm"></span> : 'Submit for Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUnitPage;

