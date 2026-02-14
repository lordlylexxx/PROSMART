import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import '../dashboard/Dashboard.css';

const UnitApprovalPage = () => {
  const { units, approveUnit, rejectUnit } = useData();
  const [filter, setFilter] = useState('pending');
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [showModal, setShowModal] = useState(false);

  const filteredUnits = filter === 'all' 
    ? units 
    : units.filter(u => u.status === filter);

  const handleApprove = async (unitId) => {
    await approveUnit(unitId);
  };

  const handleReject = async () => {
    if (selectedUnit && rejectReason) {
      await rejectUnit(selectedUnit.id, rejectReason);
      setShowModal(false);
      setRejectReason('');
      setSelectedUnit(null);
    }
  };

  const openRejectModal = (unit) => {
    setSelectedUnit(unit);
    setShowModal(true);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Unit Approvals</h1>
          <p>Review and approve property listings</p>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-tabs">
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
        <button 
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({units.length})
        </button>
      </div>

      {/* Units Table */}
      {filteredUnits.length === 0 ? (
        <div className="empty-state-card">
          <div className="empty-state-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <h3>No Units Found</h3>
          <p>No units match the selected filter.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Owner</th>
                <th>Type</th>
                <th>Price</th>
                <th>Status</th>
                <th>Submitted</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUnits.map(unit => (
                <tr key={unit.id}>
                  <td>
                    <div className="table-property">
                      <strong>{unit.title}</strong>
                      <span>{unit.location}</span>
                    </div>
                  </td>
                  <td>Owner #{unit.ownerId}</td>
                  <td>{unit.type}</td>
<td>₱{unit.price ? unit.price.toLocaleString() : '0'}/mo</td>
                  <td>
                    <span className={`status-badge ${unit.status}`}>
                      {unit.status}
                    </span>
                  </td>
                  <td>{new Date(unit.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="table-actions">
                      {unit.status === 'pending' && (
                        <>
                          <button 
                            className="btn btn-sm btn-primary"
                            onClick={() => handleApprove(unit.id)}
                          >
                            Approve
                          </button>
                          <button 
                            className="btn btn-sm btn-outline"
                            onClick={() => openRejectModal(unit)}
                          >
                            Reject
                          </button>
                        </>
                      )}
                      <button className="btn btn-sm btn-ghost">
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Reject Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Reject Unit</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <p>Please provide a reason for rejecting this unit:</p>
              <div className="form-group">
                <textarea
                  className="form-textarea"
                  placeholder="Enter rejection reason..."
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="btn btn-secondary"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleReject}
                disabled={!rejectReason}
              >
                Reject Unit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UnitApprovalPage;

