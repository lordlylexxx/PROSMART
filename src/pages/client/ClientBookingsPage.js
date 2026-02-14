import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../dashboard/Dashboard.css';

const ClientBookingsPage = () => {
  const { user, getToken } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('bookings');

  // Fetch bookings from API
  useEffect(() => {
    if (user) {
      fetchBookings();
    }
  }, [user]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const token = getToken();
      const response = await fetch('/api/bookings/my-bookings', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch bookings');
      }

      const data = await response.json();
      setBookings(data.bookings || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching bookings:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>My Bookings & Viewings</h1>
          <p>View your scheduled viewings</p>
        </div>
      </div>

      {error && (
        <div className="error-alert">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Tabs */}
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookings')}
        >
          Viewings ({bookings.length})
        </button>
      </div>

      {activeTab === 'bookings' && (
        <div className="bookings-section">
          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
            </div>
          ) : bookings.length === 0 ? (
            <div className="empty-state-card">
              <div className="empty-state-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <h3>No Scheduled Viewings</h3>
              <p>Browse properties and schedule viewings to see them here.</p>
              <Link to="/search" className="btn btn-primary">Browse Properties</Link>
            </div>
          ) : (
            <div className="bookings-timeline">
              {bookings.map(booking => (
                <div key={booking._id} className="booking-timeline-item">
                  <div className="booking-timeline-date">
                    <span className="date-day">{new Date(booking.viewingDate).getDate()}</span>
                    <span className="date-month">{new Date(booking.viewingDate).toLocaleString('default', { month: 'short' })}</span>
                  </div>
                  <div className="booking-timeline-content">
                    <div className="booking-timeline-header">
                      <h3>{booking.listing?.title || 'N/A'}</h3>
                      <span className={`status-badge ${booking.status}`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="booking-timeline-details">
                      <span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        {booking.viewingTime}
                      </span>
                      <span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        </svg>
                        {booking.listing?.location || 'N/A'}
                      </span>
                    </div>
                    {booking.message && (
                      <div className="booking-timeline-message">
                        <p><strong>Message:</strong> {booking.message}</p>
                      </div>
                    )}
                    <div className="booking-timeline-actions">
                      <Link to={`/unit/${booking.listing?._id || ''}`} className="btn btn-sm btn-outline">
                        View Property
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ClientBookingsPage;

