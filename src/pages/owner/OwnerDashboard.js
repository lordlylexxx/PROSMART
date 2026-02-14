import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import '../dashboard/Dashboard.css';

const OwnerDashboard = () => {
  const { user } = useAuth();
  const { getUnitsByOwner, getNotifications, getStats, createBooking, getBookingsByOwner } = useData();
  const [stats, setStats] = useState(null);
  const [units, setUnits] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (user) {
      setStats(getStats('owner', user.id));
      setUnits(getUnitsByOwner(user.id));
      setNotifications(getNotifications(user.id));
      setBookings(getBookingsByOwner(user.id));
    }
  }, [user, getUnitsByOwner, getNotifications, getStats, getBookingsByOwner]);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Welcome back, {user?.name}</h1>
          <p>Manage your properties and bookings</p>
        </div>
        <Link to="/owner/add-unit" className="btn btn-primary">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add New Unit
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-icon orange">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <div className="stat-card-value">{stats?.pendingUnits || 0}</div>
          <div className="stat-card-label">Pending Units</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon green">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <div className="stat-card-value">{stats?.approvedUnits || 0}</div>
          <div className="stat-card-label">Approved Units</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon gold">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
          </div>
          <div className="stat-card-value">{stats?.bookedUnits || 0}</div>
          <div className="stat-card-label">Booked Units</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon red">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
          </div>
          <div className="stat-card-value">{stats?.activeInquiries || 0}</div>
          <div className="stat-card-label">Active Inquiries</div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Recent Units */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Your Units</h3>
            <Link to="/owner/units" className="view-all-link">View All</Link>
          </div>
          <div className="card-body">
            {units.length === 0 ? (
              <div className="empty-state">
                <p>No units yet. Add your first property!</p>
                <Link to="/owner/add-unit" className="btn btn-primary btn-sm">Add Unit</Link>
              </div>
            ) : (
              <div className="unit-list">
                {units.slice(0, 4).map(unit => (
                  <div key={unit.id} className="unit-list-item">
                    <div className="unit-list-info">
                      <h4>{unit.title}</h4>
                      <p>{unit.location}</p>
                    </div>
                    <span className={`status-badge ${unit.status}`}>
                      {unit.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Recent Bookings</h3>
            <Link to="/owner/bookings" className="view-all-link">View All</Link>
          </div>
          <div className="card-body">
            {bookings.length === 0 ? (
              <div className="empty-state">
                <p>No bookings yet</p>
              </div>
            ) : (
              <div className="booking-list">
                {bookings.slice(0, 4).map(booking => (
                  <div key={booking.id} className="booking-list-item">
                    <div className="booking-list-info">
                      <h4>{booking.unitTitle}</h4>
                      <p>{booking.clientName} • {booking.viewingDate}</p>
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

      {/* Notifications */}
      <div className="dashboard-card notifications-card">
        <div className="card-header">
          <h3>Recent Notifications</h3>
        </div>
        <div className="card-body">
          {notifications.length === 0 ? (
            <div className="empty-state">
              <p>No notifications</p>
            </div>
          ) : (
            <div className="notifications-list">
              {notifications.slice(0, 5).map(notif => (
                <div key={notif.id} className={`notification-item ${!notif.read ? 'unread' : ''}`}>
                  <div className="notification-icon">
                    {notif.type === 'inquiry' ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                    )}
                  </div>
                  <div className="notification-content">
                    <h4>{notif.title}</h4>
                    <p>{notif.message}</p>
                    <span className="notification-time">
                      {new Date(notif.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;

