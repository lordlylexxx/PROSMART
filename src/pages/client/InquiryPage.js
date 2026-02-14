import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import '../dashboard/Dashboard.css';

const InquiryPage = () => {
  const { unitId } = useParams();
  const { user } = useAuth();
  const { units, addInquiry } = useData();
  const navigate = useNavigate();
  
  const [unit, setUnit] = useState(null);
  const [formData, setFormData] = useState({
    message: '',
    preferredDate: '',
    preferredTime: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const foundUnit = units.find(u => u.id === unitId);
    setUnit(foundUnit);
  }, [unitId, units]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await addInquiry({
        unitId: unitId,
        clientId: user.id,
        clientName: user.name,
        clientEmail: user.email,
        message: formData.message,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        ownerId: unit.ownerId
      });
      setSuccess(true);
      setTimeout(() => {
        navigate('/client/dashboard');
      }, 2000);
    } catch (err) {
      setError('Failed to send inquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!unit) {
    return (
      <div className="dashboard">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="unit-detail-header">
        <Link to={`/client/unit/${unitId}`} className="back-link">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Property
        </Link>
      </div>

      <div className="inquiry-layout">
        {/* Property Summary */}
        <div className="inquiry-property">
          <h3>Property Details</h3>
          <div className="inquiry-property-card">
            <div className="inquiry-property-image">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
            </div>
            <div className="inquiry-property-info">
              <h4>{unit.title}</h4>
              <p>{unit.location}</p>
<div className="inquiry-property-price">₱{unit.price ? unit.price.toLocaleString() : '0'}/mo</div>
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="inquiry-form-container">
          <h2>Send Inquiry</h2>
          <p>Fill out the form below to inquire about this property</p>

          {success && (
            <div className="alert alert-success">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              Inquiry sent successfully! We'll get back to you soon. Redirecting...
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

          <form onSubmit={handleSubmit} className="inquiry-form">
            <div className="form-group">
              <label className="form-label">Your Message</label>
              <textarea
                name="message"
                className="form-textarea"
                placeholder="I'm interested in this property and would like to know more..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Preferred Viewing Date</label>
                <input
                  type="date"
                  name="preferredDate"
                  className="form-input"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Preferred Time</label>
                <select
                  name="preferredTime"
                  className="form-select"
                  value={formData.preferredTime}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select time</option>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="01:00 PM">01:00 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                  <option value="05:00 PM">05:00 PM</option>
                </select>
              </div>
            </div>

            <div className="form-note">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
              Your inquiry will be reviewed by our admin team. You will receive a notification once the viewing is scheduled.
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => navigate(`/client/unit/${unitId}`)}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? <span className="spinner spinner-sm"></span> : 'Send Inquiry'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default InquiryPage;

