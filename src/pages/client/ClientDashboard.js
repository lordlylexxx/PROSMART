import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import '../dashboard/Dashboard.css';

const ClientDashboard = () => {
  const { user } = useAuth();
  const { units, loading, getInquiriesByClient, getBookingsByClient, getStats } = useData();
  const [stats, setStats] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredUnits, setFilteredUnits] = useState([]);

  useEffect(() => {
    if (user) {
      setStats(getStats('client', user.id));
      setInquiries(getInquiriesByClient(user.id));
      setBookings(getBookingsByClient(user.id));
    }
  }, [user, getStats, getInquiriesByClient, getBookingsByClient]);

  useEffect(() => {
    if (loading) return;
    
    const approvedUnits = units.filter(u => u.status === 'approved');
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      setFilteredUnits(
        approvedUnits.filter(u => 
          u.title.toLowerCase().includes(query) ||
          u.location.toLowerCase().includes(query) ||
          u.type.toLowerCase().includes(query) ||
          u.building?.toLowerCase().includes(query)
        )
      );
    } else {
      setFilteredUnits(approvedUnits.slice(0, 6));
    }
  }, [searchQuery, units, loading]);

  if (loading) {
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
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h1>Welcome back, {user?.name}</h1>
            <p>Find your perfect rental property</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="search-section">
          <div className="search-bar-large">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Search by location, property type, or features..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Link to={`/client/search?q=${searchQuery}`} className="btn btn-primary">
              Search
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-card-icon gold">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
            <div className="stat-card-value">{stats?.totalInquiries || 0}</div>
            <div className="stat-card-label">My Inquiries</div>
          </div>

          <div className="stat-card">
            <div className="stat-card-icon green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            <div className="stat-card-value">{stats?.totalBookings || 0}</div>
            <div className="stat-card-label">Scheduled Viewings</div>
          </div>

          <div className="stat-card">
            <div className="stat-card-icon orange">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
              </svg>
            </div>
            <div className="stat-card-value">{user?.savedUnits?.length || 0}</div>
            <div className="stat-card-label">Saved Units</div>
          </div>

          <div className="stat-card">
            <div className="stat-card-icon red">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
            </div>
            <div className="stat-card-value">{stats?.totalUnits || 0}</div>
            <div className="stat-card-label">Available Units</div>
          </div>
        </div>

        {/* Recent Inquiries & Bookings */}
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="card-header">
              <h3>Recent Inquiries</h3>
              <Link to="/client/inquiries" className="view-all-link">View All</Link>
            </div>
            <div className="card-body">
              {inquiries.length === 0 ? (
                <div className="empty-state">
                  <p>No inquiries yet</p>
                </div>
              ) : (
                <div className="inquiry-list">
                  {inquiries.slice(0, 4).map(inquiry => (
                    <div key={inquiry.id} className="inquiry-list-item">
                      <div className="inquiry-list-info">
                        <h4>Unit #{inquiry.unitId}</h4>
                        <p>{inquiry.message}</p>
                      </div>
                      <span className={`status-badge ${inquiry.status}`}>
                        {inquiry.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="dashboard-card">
            <div className="card-header">
              <h3>Scheduled Viewings</h3>
              <Link to="/client/bookings" className="view-all-link">View All</Link>
            </div>
            <div className="card-body">
              {bookings.length === 0 ? (
                <div className="empty-state">
                  <p>No scheduled viewings</p>
                </div>
              ) : (
                <div className="booking-list">
                  {bookings.slice(0, 4).map(booking => (
                    <div key={booking.id} className="booking-list-item">
                      <div className="booking-list-info">
                        <h4>{booking.unitTitle}</h4>
                        <p>{booking.viewingDate} at {booking.viewingTime}</p>
                      </div>
                      <span className={`status-badge ${booking.status}`}>
                        {booking.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Featured Units */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Featured Properties</h3>
            <Link to="/client/search" className="view-all-link">View All</Link>
          </div>
          <div className="card-body">
            {filteredUnits.length === 0 ? (
              <div className="empty-state-card">
                <div className="empty-state-icon">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                </div>
                <h3>No Properties Available</h3>
                <p>Check back later for new listings.</p>
              </div>
            ) : (
              <div className="units-grid-mini">
                {filteredUnits.map(unit => (
                  <div key={unit.id} className="unit-card-mini">
                    <div className="unit-card-mini-image">
                      {unit.images && unit.images.length > 0 ? (
                        <img 
                          src={`/${unit.images[0]}`} 
                          alt={unit.title}
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div 
                        className="unit-card-image-placeholder"
                        style={{ display: unit.images && unit.images.length > 0 ? 'none' : 'flex' }}
                      >
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                          <circle cx="8.5" cy="8.5" r="1.5"></circle>
                          <polyline points="21 15 16 10 5 21"></polyline>
                        </svg>
                      </div>
                    </div>
                    <div className="unit-card-mini-body">
                      <h4>{unit.title}</h4>
                      <p className="unit-location">{unit.location}</p>
                      <div className="unit-price">₱{unit.price ? unit.price.toLocaleString() : '0'}/mo</div>
                      <div className="unit-features">
                        <span>{unit.bedrooms || 1} bed</span>
                        <span>{unit.bathrooms || 1} bath</span>
                        <span>{unit.area || 'N/A'} sqm</span>
                      </div>
                      <Link to={`/client/unit/${unit.id}`} className="btn btn-sm btn-outline">
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Additional Styles */}
      <style>{`
        .unit-card-mini-image {
          position: relative;
          overflow: hidden;
        }
        
        .unit-card-mini-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        
        .unit-card-mini:hover .unit-card-mini-image img {
          transform: scale(1.05);
        }
        
        .unit-card-mini-image .unit-card-image-placeholder {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--gold-light), var(--gold-pale));
        }
      `}</style>
    </div>
  );
};

export default ClientDashboard;

