import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import '../dashboard/Dashboard.css';

const UnitDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, login, getToken } = useAuth();
  const { getUnitById } = useData();
  const [unit, setUnit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [bookingData, setBookingData] = useState({
    viewingDate: '',
    viewingTime: '10:00 AM',
    message: ''
  });
  const [bookingError, setBookingError] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchUnit = async () => {
      setLoading(true);
      const foundUnit = await getUnitById(id);
      setUnit(foundUnit);
      setLoading(false);
    };

    if (id) {
      fetchUnit();
    }
  }, [id, getUnitById]);

  // Handle booking button click - check authentication
  const handleBookingClick = () => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    setShowBookingModal(true);
  };

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    try {
      const loggedInUser = await login(loginData.email, loginData.password);
      if (loggedInUser) {
        setShowLoginModal(false);
        setShowBookingModal(true);
        setLoginData({ email: '', password: '' });
      } else {
        setLoginError('Invalid email or password');
      }
    } catch (err) {
      setLoginError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoginLoading(false);
    }
  };

  // Handle booking form submission - Call API
  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingError('');
    setBookingLoading(true);

    try {
      if (!bookingData.viewingDate) {
        throw new Error('Please select a viewing date');
      }

      const token = getToken();
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          listingId: unit.id || unit._id,
          viewingDate: bookingData.viewingDate,
          viewingTime: bookingData.viewingTime,
          message: bookingData.message
        })
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to create booking');
      }

      setBookingLoading(false);
      setBookingSuccess(true);
      setTimeout(() => {
        setShowBookingModal(false);
        setBookingSuccess(false);
        setBookingData({ viewingDate: '', viewingTime: '10:00 AM', message: '' });
        // Navigate to client bookings page
        navigate('/client/bookings');
      }, 2000);
    } catch (err) {
      setBookingError(err.message || 'Failed to create booking');
      setBookingLoading(false);
    }
  };

  // Handle inquiry click - also requires login
  const handleInquiryClick = () => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    navigate(`/client/inquiry/${unit.id}`);
  };

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  // Image gallery navigation
  const nextImage = () => {
    if (unit?.images && unit.images.length > 0) {
      setCurrentImageIndex((prev) => 
        prev === unit.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (unit?.images && unit.images.length > 0) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? unit.images.length - 1 : prev - 1
      );
    }
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (!unit) {
    return (
      <div className="dashboard">
        <div className="dashboard-container">
          <div className="empty-state-card">
            <div className="empty-state-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
            </div>
            <h3>Property Not Found</h3>
            <p>The property you're looking for doesn't exist or has been removed.</p>
            <Link to="/client/dashboard" className="btn btn-primary">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const hasImages = unit.images && unit.images.length > 0;

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <div className="unit-detail-header">
          <Link to="/search" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back to Listings
          </Link>
        </div>

        <div className="unit-detail-layout">
          {/* Main Content */}
          <div className="unit-detail-main">
            {/* Image Gallery */}
            <div className="unit-image-gallery">
              {hasImages ? (
                <>
                  <div className="gallery-main-image">
                    <img
                      src={`/${unit.images[currentImageIndex]}`}
                      alt={`${unit.title} - Image ${currentImageIndex + 1}`} 
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 24 24" fill="none" stroke="%23D4AF37" stroke-width="1"%3E%3Crect x="3" y="3" width="18" height="18" rx="2" ry="2"%3E%3C/rect%3E%3Ccircle cx="8.5" cy="8.5" r="1.5"%3E%3C/circle%3E%3Cpolyline points="21 15 16 10 5 21"%3E%3C/polyline%3E%3C/svg%3E';
                      }}
                    />
                    
                    {unit.images.length > 1 && (
                      <>
                        <button className="gallery-nav gallery-nav-prev" onClick={prevImage}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="15 18 9 12 15 6"></polyline>
                          </svg>
                        </button>
                        <button className="gallery-nav gallery-nav-next" onClick={nextImage}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="9 18 15 12 9 6"></polyline>
                          </svg>
                        </button>
                      </>
                    )}
                    
                    <div className="gallery-counter">
                      {currentImageIndex + 1} / {unit.images.length}
                    </div>
                  </div>
                  
                  {unit.images.length > 1 && (
                    <div className="gallery-thumbnails">
                      {unit.images.map((img, index) => (
                        <button 
                          key={index}
                          className={`gallery-thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                          onClick={() => goToImage(index)}
                        >
                          <img
                            src={`/${img}`}
                            alt={`Thumbnail ${index + 1}`}
                            loading="lazy"
                            decoding="async"
                            onError={(e) => {
                              e.target.style.display = 'none';
                            }}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="unit-detail-image">
                  <div className="unit-detail-image-placeholder">
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <circle cx="8.5" cy="8.5" r="1.5"></circle>
                      <polyline points="21 15 16 10 5 21"></polyline>
                    </svg>
                  </div>
                </div>
              )}
            </div>

            <div className="unit-detail-content">
              <div className="unit-detail-price">₱{unit.price ? unit.price.toLocaleString() : '0'}/month</div>
              <h1 className="unit-detail-title">{unit.title}</h1>
              <p className="unit-detail-location">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                {unit.location}
              </p>

              <div className="unit-detail-features">
                <div className="unit-detail-feature">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  </svg>
                  <div>
                    <strong>{unit.bedrooms || 1}</strong>
                    <span>Bedrooms</span>
                  </div>
                </div>
                <div className="unit-detail-feature">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 6l6 6-6 6V6z"></path>
                  </svg>
                  <div>
                    <strong>{unit.bathrooms || 1}</strong>
                    <span>Bathrooms</span>
                  </div>
                </div>
                <div className="unit-detail-feature">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  </svg>
                  <div>
                    <strong>{unit.area || 'N/A'}</strong>
                    <span>Sq Meters</span>
                  </div>
                </div>
                <div className="unit-detail-feature">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                  </svg>
                  <div>
                    <strong>{unit.type || 'N/A'}</strong>
                    <span>Type</span>
                  </div>
                </div>
              </div>

              <div className="unit-detail-section">
                <h3>Description</h3>
                <p>{unit.description || 'No description available.'}</p>
              </div>

              {unit.features && unit.features.length > 0 && (
                <div className="unit-detail-section">
                  <h3>Amenities</h3>
                  <div className="amenities-grid">
                    {unit.features.map((feature, index) => (
                      <div key={index} className="amenity-item">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {unit.building && (
                <div className="unit-detail-section">
                  <h3>Building Information</h3>
                  <div className="detail-info-grid">
                    <div className="detail-info-item">
                      <span className="detail-label">Building</span>
                      <span className="detail-value">{unit.building}</span>
                    </div>
                    {unit.unitNumber && (
                      <div className="detail-info-item">
                        <span className="detail-label">Unit Number</span>
                        <span className="detail-value">{unit.unitNumber}</span>
                      </div>
                    )}
                    {unit.furnishing && (
                      <div className="detail-info-item">
                        <span className="detail-label">Furnishing</span>
                        <span className="detail-value">{unit.furnishing}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="unit-detail-sidebar">
            <div className="unit-detail-card">
              <h3>Interested in this property?</h3>
              <p>Schedule a viewing or send an inquiry to the owner.</p>
              
              <div className="unit-detail-actions">
                <button 
                  className="btn btn-primary btn-lg btn-full"
                  onClick={handleInquiryClick}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                  Send Inquiry
                </button>
                <button 
                  className="btn btn-secondary btn-lg btn-full"
                  onClick={handleBookingClick}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                  Book Viewing
                </button>
              </div>
            </div>

            <div className="unit-detail-card">
              <h3>Property Status</h3>
              <div className="status-info">
                <span className={`status-badge ${unit.status || 'pending'}`}>
                  {unit.status || 'pending'}
                </span>
                <span className="availability-info">
                  {unit.availability === 'available' ? 'Available Now' : 'Not Available'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="modal login-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Sign In Required</h2>
              <button className="modal-close" onClick={() => setShowLoginModal(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <div className="login-required-message">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                <h3>Please sign in to continue</h3>
                <p>You need to be logged in to book a viewing or send an inquiry.</p>
              </div>

              {loginError && (
                <div className="alert alert-error">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="15" y1="9" x2="9" y2="15"></line>
                    <line x1="9" y1="9" x2="15" y2="15"></line>
                  </svg>
                  {loginError}
                </div>
              )}

              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Enter your email"
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-input"
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg btn-full"
                  disabled={loginLoading}
                >
                  {loginLoading ? (
                    <span className="spinner spinner-sm"></span>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </form>

              <div className="login-modal-footer">
                <p>Don't have an account? <Link to="/register/client">Register here</Link></p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="modal-overlay" onClick={() => setShowBookingModal(false)}>
          <div className="modal booking-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Book a Viewing</h2>
              <button className="modal-close" onClick={() => setShowBookingModal(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              {bookingSuccess ? (
                <div className="booking-success">
                  <div className="success-icon">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                  <h3>Booking Request Submitted!</h3>
                  <p>Your viewing request has been sent. You'll be notified once it's approved.</p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit}>
                  <div className="booking-property-summary">
                    <div className="booking-property-image">
                      {hasImages ? (
                        <img src={`/${unit.images[0]}`} alt={unit.title} />
                      ) : (
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                          <circle cx="8.5" cy="8.5" r="1.5"></circle>
                          <polyline points="21 15 16 10 5 21"></polyline>
                        </svg>
                      )}
                    </div>
                    <div className="booking-property-info">
                      <h4>{unit.title}</h4>
                      <p>{unit.location}</p>
                      <span className="booking-price">₱{unit.price ? unit.price.toLocaleString() : '0'}/month</span>
                    </div>
                  </div>

                  {bookingError && (
                    <div className="alert alert-error">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="15" y1="9" x2="9" y2="15"></line>
                        <line x1="9" y1="9" x2="15" y2="15"></line>
                      </svg>
                      {bookingError}
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label">Select Date</label>
                    <input
                      type="date"
                      className="form-input"
                      value={bookingData.viewingDate}
                      onChange={(e) => setBookingData({ ...bookingData, viewingDate: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Select Time</label>
                    <div className="time-slots-grid">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          type="button"
                          className={`time-slot ${bookingData.viewingTime === time ? 'selected' : ''}`}
                          onClick={() => setBookingData({ ...bookingData, viewingTime: time })}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Message (Optional)</label>
                    <textarea
                      className="form-textarea"
                      placeholder="Any special requests or questions..."
                      value={bookingData.message}
                      onChange={(e) => setBookingData({ ...bookingData, message: e.target.value })}
                      rows="3"
                    ></textarea>
                  </div>

                  <div className="booking-summary">
                    <h4>Booking Summary</h4>
                    <div className="booking-summary-item">
                      <span>Property</span>
                      <span>{unit.title}</span>
                    </div>
                    <div className="booking-summary-item">
                      <span>Date</span>
                      <span>{bookingData.viewingDate ? new Date(bookingData.viewingDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'Not selected'}</span>
                    </div>
                    <div className="booking-summary-item">
                      <span>Time</span>
                      <span>{bookingData.viewingTime}</span>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg btn-full"
                    disabled={bookingLoading || !bookingData.viewingDate}
                  >
                    {bookingLoading ? (
                      <span className="spinner spinner-sm"></span>
                    ) : (
                      <>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        Confirm Booking
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .unit-image-gallery {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
        }
        
        .gallery-main-image {
          position: relative;
          width: 100%;
          height: 450px;
          background: var(--off-white);
          overflow: hidden;
        }
        
        .gallery-main-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        
        .gallery-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
          background: rgba(255, 255, 255, 0.9);
          border: none;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          box-shadow: var(--shadow-md);
          z-index: 10;
        }
        
        .gallery-nav:hover {
          background: var(--white);
          transform: translateY(-50%) scale(1.1);
        }
        
        .gallery-nav svg {
          color: var(--dark-gray);
        }
        
        .gallery-nav-prev { left: 16px; }
        .gallery-nav-next { right: 16px; }
        
        .gallery-counter {
          position: absolute;
          bottom: 16px;
          right: 16px;
          background: rgba(0, 0, 0, 0.7);
          color: white;
          padding: 6px 12px;
          border-radius: var(--radius-md);
          font-size: 14px;
          font-weight: 500;
        }
        
        .gallery-thumbnails {
          display: flex;
          gap: 8px;
          padding: 12px;
          overflow-x: auto;
          background: var(--off-white);
        }
        
        .gallery-thumbnail {
          width: 80px;
          height: 60px;
          border: 2px solid transparent;
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          flex-shrink: 0;
          padding: 0;
          background: none;
          transition: all 0.2s ease;
        }
        
        .gallery-thumbnail:hover { border-color: var(--gold-light); }
        .gallery-thumbnail.active { border-color: var(--gold-primary); }
        .gallery-thumbnail img { width: 100%; height: 100%; object-fit: cover; }
        
        .detail-info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        
        .detail-info-item {
          display: flex;
          flex-direction: column;
          padding: 12px;
          background: var(--off-white);
          border-radius: var(--radius-md);
        }
        
        .detail-label {
          font-size: 12px;
          color: var(--medium-gray);
          text-transform: uppercase;
          margin-bottom: 4px;
        }
        
        .detail-value {
          font-weight: 600;
          color: var(--dark-gray);
        }
        
        .booking-property-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .login-modal {
          max-width: 420px;
        }
        
        .login-required-message {
          text-align: center;
          padding: var(--space-lg) 0;
        }
        
        .login-required-message svg {
          color: var(--gold-primary);
          margin-bottom: var(--space-md);
        }
        
        .login-required-message h3 {
          margin-bottom: var(--space-sm);
        }
        
        .login-required-message p {
          color: var(--medium-gray);
        }
        
        .login-modal-footer {
          text-align: center;
          margin-top: var(--space-lg);
          padding-top: var(--space-lg);
          border-top: 1px solid var(--light-gray);
        }
        
        .login-modal-footer p {
          color: var(--medium-gray);
        }
        
        .login-modal-footer a {
          font-weight: 600;
        }
        
        @media (max-width: 768px) {
          .gallery-main-image { height: 300px; }
          .gallery-nav { width: 40px; height: 40px; }
          .gallery-thumbnails { padding: 8px; }
          .gallery-thumbnail { width: 60px; height: 50px; }
          .detail-info-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default UnitDetailPage;

