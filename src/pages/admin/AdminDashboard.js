import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import '../dashboard/Dashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const { getStats, units, inquiries, bookings } = useData();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    setStats(getStats('admin', null));
  }, [getStats, units, inquiries, bookings]);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Overview of platform activities</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Generate Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-icon gold">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
          </div>
          <div className="stat-card-value">{units.length}</div>
          <div className="stat-card-label">Total Units</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon orange">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <div className="stat-card-value">{units.filter(u => u.status === 'pending').length}</div>
          <div className="stat-card-label">Pending Approvals</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon green">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
          </div>
          <div className="stat-card-value">{inquiries.length}</div>
          <div className="stat-card-label">Active Inquiries</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon red">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </div>
          <div className="stat-card-value">{bookings.length}</div>
          <div className="stat-card-label">Total Bookings</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="dashboard-card">
        <div className="card-header">
          <h3>Quick Actions</h3>
        </div>
        <div className="card-body">
          <div className="quick-actions-grid">
            <Link to="/admin/units" className="quick-action-card">
              <div className="quick-action-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <div className="quick-action-content">
                <h4>Approve Units</h4>
                <p>Review and approve property listings</p>
              </div>
            </Link>

            <Link to="/admin/inquiries" className="quick-action-card">
              <div className="quick-action-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
              </div>
              <div className="quick-action-content">
                <h4>Manage Inquiries</h4>
                <p>Handle client inquiries and requests</p>
              </div>
            </Link>

            <Link to="/admin/bookings" className="quick-action-card">
              <div className="quick-action-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <div className="quick-action-content">
                <h4>Manage Bookings</h4>
                <p>Review and manage viewing schedules</p>
              </div>
            </Link>

            <Link to="/admin/contracts" className="quick-action-card">
              <div className="quick-action-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
              </div>
              <div className="quick-action-content">
                <h4>Contracts</h4>
                <p>View and manage lease contracts</p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Recent Units</h3>
            <Link to="/admin/units" className="view-all-link">View All</Link>
          </div>
          <div className="card-body">
            <div className="activity-list">
              {units.slice(0, 5).map(unit => (
                <div key={unit.id} className="activity-item">
                  <div className="activity-info">
                    <h4>{unit.title}</h4>
                    <p>{unit.location}</p>
                  </div>
                  <span className={`status-badge ${unit.status}`}>
                    {unit.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <h3>Recent Inquiries</h3>
            <Link to="/admin/inquiries" className="view-all-link">View All</Link>
          </div>
          <div className="card-body">
            <div className="activity-list">
              {inquiries.slice(0, 5).map(inquiry => (
                <div key={inquiry.id} className="activity-item">
                  <div className="activity-info">
                    <h4>{inquiry.clientName}</h4>
                    <p>Unit #{inquiry.unitId}</p>
                  </div>
                  <span className={`status-badge ${inquiry.status}`}>
                    {inquiry.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

