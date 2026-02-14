import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import '../dashboard/Dashboard.css';

const InquiryManagementPage = () => {
  const { inquiries, units, updateInquiryStatus, createBooking } = useData();
  const [filter, setFilter] = useState('pending');
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingData, setBookingData] = useState({
    viewingDate: '',
    viewingTime: ''
  });

  const filteredInquiries = filter === 'all' 
    ? inquiries 
    : inquiries.filter(i => i.status === filter);

  const getUnitDetails = (unitId) => {
    return units.find(u => u.id === unitId);
  };

  const handleStatusChange = async (inquiryId, status) => {
    await updateInquiryStatus(inquiryId, status);
  };

  const openBookingModal = (inquiry) => {
    setSelectedInquiry(inquiry);
    setShowBookingModal(true);
  };

  const handleCreateBooking = async () => {
    if (selectedInquiry && bookingData.viewingDate && bookingData.viewingTime) {
      await createBooking({
        unitId: selectedInquiry.unitId,
        clientId: selectedInquiry.clientId,
        clientName: selectedInquiry.clientName,
        ownerId: selectedInquiry.ownerId,
        viewingDate: bookingData.viewingDate,
        viewingTime: bookingData.viewingTime
      });
      await updateInquiryStatus(selectedInquiry.id, 'processed');
      setShowBookingModal(false);
      setBookingData({ viewingDate: '', viewingTime: '' });
      setSelectedInquiry(null);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Inquiry Management</h1>
          <p>Manage client inquiries and schedule viewings</p>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-tabs">
        <button 
          className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending ({inquiries.filter(i => i.status === 'pending').length})
        </button>
        <button 
          className={`filter-tab ${filter === 'processed' ? 'active' : ''}`}
          onClick={() => setFilter('processed')}
        >
          Processed ({inquiries.filter(i => i.status === 'processed').length})
        </button>
        <button 
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({inquiries.length})
        </button>
      </div>

      {/* Inquiries Table */}
      {filteredInquiries.length === 0 ? (
        <div className="empty-state-card">
          <div className="empty-state-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
          </div>
          <h3>No Inquiries Found</h3>
          <p>No inquiries match the selected filter.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Property</th>
                <th>Message</th>
                <th>Preferred Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInquiries.map(inquiry => {
                const unit = getUnitDetails(inquiry.unitId);
                return (
                  <tr key={inquiry.id}>
                    <td>
                      <div className="table-client">
                        <strong>{inquiry.clientName}</strong>
                        <span>{inquiry.clientEmail}</span>
                      </div>
                    </td>
                    <td>
                      <div className="table-property">
                        <strong>{unit?.title || 'Unknown'}</strong>
                        <span>{unit?.location}</span>
                      </div>
                    </td>
                    <td className="table-message">{inquiry.message}</td>
                    <td>
                      {inquiry.preferredDate}<br/>
                      <small>{inquiry.preferredTime}</small>
                    </td>
                    <td>
                      <span className={`status-badge ${inquiry.status}`}>
                        {inquiry.status}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        {inquiry.status === 'pending' && (
                          <button 
                            className="btn btn-sm btn-primary"
                            onClick={() => openBookingModal(inquiry)}
                          >
                            Schedule Viewing
                          </button>
                        )}
                        {inquiry.status === 'pending' && (
                          <button 
                            className="btn btn-sm btn-outline"
                            onClick={() => handleStatusChange(inquiry.id, 'processed')}
                          >
                            Mark Processed
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="modal-overlay" onClick={() => setShowBookingModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Schedule Viewing</h3>
              <button className="modal-close" onClick={() => setShowBookingModal(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Viewing Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={bookingData.viewingDate}
                  onChange={(e) => setBookingData({...bookingData, viewingDate: e.target.value})}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Viewing Time</label>
                <select
                  className="form-select"
                  value={bookingData.viewingTime}
                  onChange={(e) => setBookingData({...bookingData, viewingTime: e.target.value})}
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
            <div className="modal-footer">
              <button 
                className="btn btn-secondary"
                onClick={() => setShowBookingModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleCreateBooking}
                disabled={!bookingData.viewingDate || !bookingData.viewingTime}
              >
                Create Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InquiryManagementPage;

