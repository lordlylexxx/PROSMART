import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import '../dashboard/Dashboard.css';

const ContractPage = () => {
  const { bookingId } = useParams();
  const { user } = useAuth();
  const { contracts, bookings, units, signContract } = useData();
  const navigate = useNavigate();
  
  const [contract, setContract] = useState(null);
  const [booking, setBooking] = useState(null);
  const [unit, setUnit] = useState(null);
  const [loading, setLoading] = useState(false);
  const [signed, setSigned] = useState(false);

  useEffect(() => {
    const foundContract = contracts.find(c => c.id === bookingId);
    if (foundContract) {
      setContract(foundContract);
      const foundBooking = bookings.find(b => b.id === foundContract.bookingId);
      setBooking(foundBooking);
      const foundUnit = units.find(u => u.id === foundContract.unitId);
      setUnit(foundUnit);
    }
  }, [bookingId, contracts, bookings, units]);

  const handleSign = async () => {
    setLoading(true);
    try {
      await signContract(bookingId, 'client');
      setSigned(true);
    } catch (err) {
      console.error('Failed to sign contract');
    } finally {
      setLoading(false);
    }
  };

  if (!contract) {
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
      <div className="unit-detail-header">
        <Link to="/client/bookings" className="back-link">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Bookings
        </Link>
      </div>

      <div className="contract-layout">
        <div className="contract-document">
          <div className="contract-header-section">
            <div className="contract-brand">
              <span className="brand-icon">◆</span>
              <span className="brand-text">PROSMART ESTATE</span>
            </div>
            <h1>Lease Agreement</h1>
            <p className="contract-id">Contract ID: #{contract.id}</p>
          </div>

          <div className="contract-section">
            <h3>Property Details</h3>
            <div className="contract-detail-grid">
              <div className="contract-detail-item">
                <span className="detail-label">Property</span>
                <span className="detail-value">{unit?.title || 'N/A'}</span>
              </div>
              <div className="contract-detail-item">
                <span className="detail-label">Location</span>
                <span className="detail-value">{unit?.location || 'N/A'}</span>
              </div>
              <div className="contract-detail-item">
                <span className="detail-label">Type</span>
                <span className="detail-value">{unit?.type || 'N/A'}</span>
              </div>
            </div>
          </div>

          <div className="contract-section">
            <h3>Financial Terms</h3>
            <div className="contract-detail-grid">
              <div className="contract-detail-item">
                <span className="detail-label">Monthly Rent</span>
                <span className="detail-value">${contract.rent}/month</span>
              </div>
              <div className="contract-detail-item">
                <span className="detail-label">Security Deposit</span>
                <span className="detail-value">${contract.deposit}</span>
              </div>
              <div className="contract-detail-item">
                <span className="detail-label">Lease Term</span>
                <span className="detail-value">{contract.terms}</span>
              </div>
            </div>
          </div>

          <div className="contract-section">
            <h3>Lease Period</h3>
            <div className="contract-detail-grid">
              <div className="contract-detail-item">
                <span className="detail-label">Start Date</span>
                <span className="detail-value">{new Date(contract.startDate).toLocaleDateString()}</span>
              </div>
              <div className="contract-detail-item">
                <span className="detail-label">End Date</span>
                <span className="detail-value">{new Date(contract.endDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="contract-section">
            <h3>Terms and Conditions</h3>
            <div className="contract-terms">
              <p>1. The tenant agrees to pay rent on the first of each month.</p>
              <p>2. A security deposit is required and will be returned at the end of the lease term, less any deductions for damages.</p>
              <p>3. The tenant agrees to maintain the property in good condition.</p>
              <p>4. No pets are allowed without prior written consent from the landlord.</p>
              <p>5. The tenant is responsible for utility payments unless otherwise specified.</p>
              <p>6. Notice of at least 30 days is required before moving out.</p>
            </div>
          </div>
        </div>

        <div className="contract-sidebar">
          <div className="contract-signature-card">
            <h3>Sign Contract</h3>
            <p>Please review the contract details carefully before signing.</p>

            <div className="signature-status-section">
              <div className={`signature-status-item ${contract.clientSigned ? 'signed' : ''}`}>
                <div className="signature-status-icon">
                  {contract.clientSigned ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"></circle>
                    </svg>
                  )}
                </div>
                <div className="signature-status-text">
                  <strong>Your Signature</strong>
                  <span>{contract.clientSigned ? 'Signed' : 'Pending'}</span>
                </div>
              </div>

              <div className={`signature-status-item ${contract.ownerSigned ? 'signed' : ''}`}>
                <div className="signature-status-icon">
                  {contract.ownerSigned ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"></circle>
                    </svg>
                  )}
                </div>
                <div className="signature-status-text">
                  <strong>Owner Signature</strong>
                  <span>{contract.ownerSigned ? 'Signed' : 'Pending'}</span>
                </div>
              </div>
            </div>

            {signed || contract.clientSigned ? (
              <div className="alert alert-success">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                Contract signed successfully!
              </div>
            ) : (
              <>
                <button 
                  className="btn btn-primary btn-lg btn-full"
                  onClick={handleSign}
                  disabled={loading}
                >
                  {loading ? <span className="spinner spinner-sm"></span> : (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
                        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
                        <path d="M2 2l7.586 7.586"></path>
                        <circle cx="11" cy="11" r="2"></circle>
                      </svg>
                      Sign Contract
                    </>
                  )}
                </button>
                <p className="sign-note">By signing, you agree to the terms and conditions of this lease agreement.</p>
              </>
            )}
          </div>

          <div className="contract-help-card">
            <h4>Need Help?</h4>
            <p>Contact our support team if you have any questions about this contract.</p>
            <button className="btn btn-outline btn-sm">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContractPage;

