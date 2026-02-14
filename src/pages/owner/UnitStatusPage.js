import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import '../dashboard/Dashboard.css';

const UnitStatusPage = () => {
  const { user } = useAuth();
  const { getUnitsByOwner } = useData();
  const [units, setUnits] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (user) {
      setUnits(getUnitsByOwner(user.id));
    }
  }, [user, getUnitsByOwner]);

  const filteredUnits = filter === 'all' 
    ? units 
    : units.filter(u => u.status === filter);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>My Units</h1>
          <p>View and manage your property listings</p>
        </div>
        <Link to="/owner/add-unit" className="btn btn-primary">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add New Unit
        </Link>
      </div>

      {/* Filters */}
      <div className="filter-tabs">
        <button 
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({units.length})
        </button>
        <button 
          className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending ({units.filter(u => u.status === 'pending').length})
        </button>
        <button 
          className={`filter-tab ${filter === 'approved' ? 'active' : ''}`}
          onClick={() => setFilter('approved')}
        >
          Approved ({units.filter(u => u.status === 'approved').length})
        </button>
        <button 
          className={`filter-tab ${filter === 'rejected' ? 'active' : ''}`}
          onClick={() => setFilter('rejected')}
        >
          Rejected ({units.filter(u => u.status === 'rejected').length})
        </button>
      </div>

      {/* Units Grid */}
      {filteredUnits.length === 0 ? (
        <div className="empty-state-card">
          <div className="empty-state-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
          </div>
          <h3>No units found</h3>
          <p>
            {filter === 'all' 
              ? "You haven't added any units yet." 
              : `No units with ${filter} status.`}
          </p>
          <Link to="/owner/add-unit" className="btn btn-primary">Add Your First Unit</Link>
        </div>
      ) : (
        <div className="units-grid">
          {filteredUnits.map(unit => (
            <div key={unit.id} className="unit-card-full">
              <div className="unit-card-image">
                <div className="unit-card-image-placeholder">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                </div>
<div className="unit-card-price">₱{unit.price ? unit.price.toLocaleString() : '0'}/mo</div>
                <span className={`status-badge ${unit.status} unit-status-badge`}>
                  {unit.status}
                </span>
              </div>
              <div className="unit-card-body">
                <h3 className="unit-card-title">{unit.title}</h3>
                <p className="unit-card-location">{unit.location}</p>
                
                <div className="unit-card-features">
                  <span className="unit-card-feature">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    </svg>
                    {unit.bedrooms} Bed
                  </span>
                  <span className="unit-card-feature">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 6l6 6-6 6V6z"></path>
                    </svg>
                    {unit.bathrooms} Bath
                  </span>
                  <span className="unit-card-feature">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    </svg>
                    {unit.area} sqft
                  </span>
                </div>

                {unit.status === 'rejected' && unit.rejectionReason && (
                  <div className="unit-rejection-note">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    <span>{unit.rejectionReason}</span>
                  </div>
                )}

                <div className="unit-card-actions">
                  {unit.status === 'rejected' && (
                    <Link to={`/owner/units/${unit.id}/edit`} className="btn btn-primary btn-sm">
                      Edit & Resubmit
                    </Link>
                  )}
                  <Link to={`/owner/units/${unit.id}`} className="btn btn-outline btn-sm">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UnitStatusPage;

