import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import '../dashboard/Dashboard.css';

const OwnerBookingsPage = () => {
  const { user } = useAuth();
  const { getBookingsByOwner, getContractsByOwner, units } = useData();
  const [bookings, setBookings] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [activeTab, setActiveTab] = useState('bookings');

  useEffect(() => {
    if (user) {
      setBookings(getBookingsByOwner(user.id));
      setContracts(getContractsByOwner(user.id));
    }
  }, [user, getBookingsByOwner, getContractsByOwner]);

  const getUnitDetails = (unitId) => {
    return units.find(u => u.id === unitId);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Bookings & Contracts</h1>
          <p>View your bookings and manage contracts</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookings')}
        >
          Bookings
        </button>
        <button 
          className={`tab ${activeTab === 'contracts' ? 'active' : ''}`}
          onClick={() => setActiveTab('contracts')}
        >
          Contracts
        </button>
      </div>

      {activeTab === 'bookings' && (
        <div className="bookings-section">
          {bookings.length === 0 ? (
            <div className="empty-state-card">
              <div className="empty-state-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <h3>No Bookings Yet</h3>
              <p>When clients schedule viewings, they will appear here.</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Client</th>
                    <th>Viewing Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(booking => (
                    <tr key={booking.id}>
                      <td>
                        <div className="table-property">
                          <strong>{booking.unitTitle}</strong>
                        </div>
                      </td>
                      <td>{booking.clientName}</td>
                      <td>{new Date(booking.viewingDate).toLocaleDateString()}</td>
                      <td>{booking.viewingTime}</td>
                      <td>
                        <span className={`status-badge ${booking.status}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'contracts' && (
        <div className="contracts-section">
          {contracts.length === 0 ? (
            <div className="empty-state-card">
              <div className="empty-state-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                </svg>
              </div>
              <h3>No Contracts Yet</h3>
              <p>Contracts will appear here when bookings are confirmed.</p>
            </div>
          ) : (
            <div className="contracts-grid">
              {contracts.map(contract => (
                <div key={contract.id} className="contract-card">
                  <div className="contract-header">
                    <h3>{booking?.unitTitle || 'Property'}</h3>
                    <span className={`status-badge ${contract.status}`}>
                      {contract.status}
                    </span>
                  </div>
                  <div className="contract-body">
                    <div className="contract-detail">
                      <span className="contract-label">Client</span>
                      <span className="contract-value">Client Name</span>
                    </div>
                    <div className="contract-detail">
                      <span className="contract-label">Rent</span>
                      <span className="contract-value">${contract.rent}/mo</span>
                    </div>
                    <div className="contract-detail">
                      <span className="contract-label">Security Deposit</span>
                      <span className="contract-value">${contract.deposit}</span>
                    </div>
                    <div className="contract-detail">
                      <span className="contract-label">Lease Term</span>
                      <span className="contract-value">{contract.terms}</span>
                    </div>
                    <div className="contract-detail">
                      <span className="contract-label">Start Date</span>
                      <span className="contract-value">
                        {new Date(contract.startDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="contract-detail">
                      <span className="contract-label">End Date</span>
                      <span className="contract-value">
                        {new Date(contract.endDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="contract-signatures">
                    <div className={`signature-status ${contract.clientSigned ? 'signed' : ''}`}>
                      <span className="signature-icon">
                        {contract.clientSigned ? '✓' : '○'}
                      </span>
                      Client Signature
                    </div>
                    <div className={`signature-status ${contract.ownerSigned ? 'signed' : ''}`}>
                      <span className="signature-icon">
                        {contract.ownerSigned ? '✓' : '○'}
                      </span>
                      Owner Signature
                    </div>
                  </div>
                  <div className="contract-actions">
                    <button className="btn btn-outline btn-sm">
                      Preview Contract
                    </button>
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

export default OwnerBookingsPage;

