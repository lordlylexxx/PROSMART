import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../dashboard/Dashboard.css';

const BookingManagementPage = () => {
  const { user, getToken } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [actionLoading, setActionLoading] = useState(null);
  const [error, setError] = useState(null);

  // Fetch bookings from API
  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const token = getToken();
      const response = await fetch('/api/bookings/admin/all', {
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

  const handleApprove = async (bookingId) => {
    setActionLoading(bookingId);
    try {
      const token = getToken();
      const response = await fetch(`/api/bookings/admin/${bookingId}/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: 'approved' })
      });

      if (!response.ok) {
        throw new Error('Failed to approve booking');
      }

      const data = await response.json();
      setBookings(bookings.map(b => 
        b._id === bookingId ? data.booking : b
      ));
      setError(null);
    } catch (err) {
      console.error('Error approving booking:', err);
      setError(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (bookingId) => {
    setActionLoading(bookingId);
    try {
      const token = getToken();
      const response = await fetch(`/api/bookings/admin/${bookingId}/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: 'rejected' })
      });

      if (!response.ok) {
        throw new Error('Failed to reject booking');
      }

      const data = await response.json();
      setBookings(bookings.map(b => 
        b._id === bookingId ? data.booking : b
      ));
      setError(null);
    } catch (err) {
      console.error('Error rejecting booking:', err);
      setError(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const filteredBookings = statusFilter === 'all' 
    ? bookings 
    : bookings.filter(b => b.status === statusFilter);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'pending': return 'pending';
      case 'approved': return 'approved';
      case 'rejected': return 'rejected';
      case 'completed': return 'active';
      default: return '';
    }
  };

  const [salespersons, setSalespersons] = useState([]);
  const [assignLoading, setAssignLoading] = useState({});

  useEffect(() => {
    const fetchSalespersons = async () => {
      try {
        const token = getToken();
        const res = await fetch('/api/salespersons', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) return;
        const json = await res.json();
        setSalespersons(json.salespersons || []);
      } catch (err) {
        console.warn('Failed to load salespersons', err);
      }
    };
    fetchSalespersons();
  }, [getToken]);

  const handleAssign = async (bookingId, assignee) => {
    setAssignLoading(prev => ({ ...prev, [bookingId]: true }));
    try {
      const token = getToken();
      const response = await fetch(`/api/bookings/admin/${bookingId}/assign`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ assignedTo: assignee || null, notify: true })
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || 'Failed to assign salesperson');
      }

      const data = await response.json();
      setBookings(prev => prev.map(b => b._id === bookingId ? data.booking : b));
      setError(null);
    } catch (err) {
      console.error('Assign error:', err);
      setError(err.message || 'Failed to assign');
    } finally {
      setAssignLoading(prev => ({ ...prev, [bookingId]: false }));
    }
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

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Booking Management</h1>
          <p>Manage viewing bookings and schedule approvals</p>
        </div>
        <div className="header-actions">
          <Link to="/admin/dashboard" className="btn btn-outline">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back to Dashboard
          </Link>
        </div>
      </div>

      {error && (
        <div className="error-alert">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-icon orange">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <div className="stat-card-value">{bookings.filter(b => b.status === 'pending').length}</div>
          <div className="stat-card-label">Pending</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon green">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <div className="stat-card-value">{bookings.filter(b => b.status === 'approved').length}</div>
          <div className="stat-card-label">Approved</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon red">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="15" y1="9" x2="9" y2="15"></line>
              <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
          </div>
          <div className="stat-card-value">{bookings.filter(b => b.status === 'rejected').length}</div>
          <div className="stat-card-label">Rejected</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon gold">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
          </div>
          <div className="stat-card-value">{bookings.filter(b => b.status === 'completed').length}</div>
          <div className="stat-card-label">Completed</div>
        </div>
      </div>

      {/* Booking Management Card */}
      <div className="booking-management-card">
        <div className="booking-management-header">
          <h3>All Bookings</h3>
          <div className="booking-management-filters">
            <button 
              className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
              onClick={() => setStatusFilter('all')}
            >
              All ({bookings.length})
            </button>
            <button 
              className={`filter-btn ${statusFilter === 'pending' ? 'active' : ''}`}
              onClick={() => setStatusFilter('pending')}
            >
              Pending ({bookings.filter(b => b.status === 'pending').length})
            </button>
            <button 
              className={`filter-btn ${statusFilter === 'approved' ? 'active' : ''}`}
              onClick={() => setStatusFilter('approved')}
            >
              Approved ({bookings.filter(b => b.status === 'approved').length})
            </button>
            <button 
              className={`filter-btn ${statusFilter === 'rejected' ? 'active' : ''}`}
              onClick={() => setStatusFilter('rejected')}
            >
              Rejected ({bookings.filter(b => b.status === 'rejected').length})
            </button>
          </div>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="empty-state-card">
            <div className="empty-state-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            <h3>No Bookings Found</h3>
            <p>There are no bookings matching the selected filter.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="booking-table">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Client</th>
                  <th>Date & Time</th>
                  <th>Status</th>
                  <th>Assigned</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map(booking => (
                  <tr key={booking._id}>
                    <td>
                      <div className="booking-info">
                        <strong>{booking.listing?.title || 'N/A'}</strong>
                        <span>{booking.listing?.location || 'N/A'}</span>
                      </div>
                    </td>
                    <td>
                      <div className="client-info">
                        <strong>{booking.client?.name || 'N/A'}</strong>
                        <span>{booking.client?.email || 'N/A'}</span>
                        <span>{booking.client?.phone || 'N/A'}</span>
                      </div>
                    </td>
                    <td>
                      <div className="datetime-info">
                        <span className="date">
                          {new Date(booking.viewingDate).toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                        <span className="time">{booking.viewingTime}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge ${getStatusBadgeClass(booking.status)}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td>
                      <div style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
                        <select
                          value={booking.assignedTo || ''}
                          onChange={(e) => handleAssign(booking._id, e.target.value)}
                          className="form-select"
                          disabled={!!assignLoading[booking._id]}
                        >
                          <option value="">Unassigned</option>
                          {salespersons.map(sp => (
                            <option key={sp._id} value={sp.name}>{sp.name} — {sp.email}</option>
                          ))}
                        </select>
                        {assignLoading[booking._id] && <div className="spinner spinner-sm" style={{marginLeft:8}}></div>}
                      </div>
                    </td>
                    <td>
                      <div className="booking-actions">
                        {booking.status === 'pending' && (
                          <>
                            <button 
                              className="btn btn-sm approve-btn"
                              onClick={() => handleApprove(booking._id)}
                              disabled={actionLoading === booking._id}
                            >
                              {actionLoading === booking._id ? (
                                <span className="spinner spinner-sm"></span>
                              ) : (
                                'Approve'
                              )}
                            </button>
                            <button 
                              className="btn btn-sm reject-btn"
                              onClick={() => handleReject(booking._id)}
                              disabled={actionLoading === booking._id}
                            >
                              Reject
                            </button>
                          </>
                        )}
                        {booking.status === 'approved' && (
                          <button className="btn btn-sm btn-outline">
                            View Details
                          </button>
                        )}
                        {booking.status === 'rejected' && (
                          <span className="text-sm text-gray">No actions available</span>
                        )}
                        {booking.status === 'completed' && (
                          <button className="btn btn-sm btn-outline">
                            View Contract
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingManagementPage;

