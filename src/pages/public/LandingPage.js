import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './LandingPage.css';

const LandingPage = () => {
  const { isAuthenticated, user } = useAuth();

  const getDashboardLink = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'admin': return '/admin/dashboard';
      case 'owner': return '/owner/dashboard';
      case 'client': return '/client/dashboard';
      default: return '/';
    }
  };

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-pattern"></div>
        </div>
        
        <header className="hero-header">
          <Link to="/" className="hero-brand">
            <img src="/mainlogo.png" alt="PROSMART ESTATE" className="hero-logo" />
            <span className="brand-text">PROSMART ESTATE</span>
          </Link>
          <nav className="hero-nav">
            {isAuthenticated ? (
              <Link to={getDashboardLink()} className="btn btn-primary">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost">Login</Link>
                <Link to="/register" className="btn btn-primary">Get Started</Link>
              </>
            )}
          </nav>
        </header>

        <div className="hero-content">
          <div className="hero-badge animate-fadeIn">
            <span className="badge-dot"></span>
            Premium Real Estate Platform
          </div>
          <h1 className="hero-title animate-slideUp stagger-1">
            Find Your Perfect<br />
            <span className="text-gold">Dream Space</span>
          </h1>
          <p className="hero-subtitle animate-slideUp stagger-2">
            Connect with top property owners, agents, and clients. 
            Streamlined real estate management at your fingertips.
          </p>
          <div className="hero-actions animate-slideUp stagger-3">
            <Link to="/register" className="btn btn-primary btn-lg">
              Start Now
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>
            <Link to="/login" className="btn btn-outline btn-lg">
              Sign In
            </Link>
          </div>
        </div>

        <div className="hero-stats animate-slideUp stagger-4">
          <div className="hero-stat">
            <div className="hero-stat-value">500+</div>
            <div className="hero-stat-label">Properties</div>
          </div>
          <div className="hero-stat-divider"></div>
          <div className="hero-stat">
            <div className="hero-stat-value">200+</div>
            <div className="hero-stat-label">Owners</div>
          </div>
          <div className="hero-stat-divider"></div>
          <div className="hero-stat">
            <div className="hero-stat-value">1000+</div>
            <div className="hero-stat-label">Happy Clients</div>
          </div>
        </div>

        <div className="hero-scroll">
          <span>Scroll to explore</span>
          <div className="scroll-indicator">
            <div className="scroll-dot"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose PROSMART ESTATE</h2>
            <p>Everything you need for seamless real estate management</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
              </div>
              <h3>Property Management</h3>
              <p>Easily list, manage, and track your properties with comprehensive tools and analytics.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </div>
              <h3>Smart Search</h3>
              <p>Find your ideal property with advanced filters, saving preferences, and personalized recommendations.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
              </div>
              <h3>Digital Contracts</h3>
              <p>Streamlined contract management with digital signatures and secure storage.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <h3>Verified Listings</h3>
              <p>All properties are verified by our admin team ensuring authenticity and quality.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="roles">
        <div className="container">
          <div className="section-header">
            <h2>Choose Your Role</h2>
            <p>Join our platform as a property professional or client</p>
          </div>

          <div className="roles-grid">
            <div className="role-card">
              <div className="role-icon owner-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <h3>Owner / Agent</h3>
              <p>List your properties, manage bookings, and grow your real estate business.</p>
              <ul className="role-features">
                <li>Property Listings</li>
                <li>Booking Management</li>
                <li>Contract Handling</li>
              </ul>
              <Link to="/register/owner" className="btn btn-primary">
                Register as Owner
              </Link>
            </div>

            <div className="role-card">
              <div className="role-icon client-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3>Renter / Client</h3>
              <p>Search properties, schedule viewings, and find your perfect rental home.</p>
              <ul className="role-features">
                <li>Property Search</li>
                <li>Schedule Viewings</li>
                <li>Digital Contracts</li>
              </ul>
              <Link to="/register/client" className="btn btn-primary">
                Register as Client
              </Link>
            </div>

            <div className="role-card admin-card">
              <div className="role-icon admin-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <h3>Admin</h3>
              <p>Manage the platform, approve listings, and oversee all operations.</p>
              <ul className="role-features">
                <li>Unit Approvals</li>
                <li>Full Analytics</li>
                <li>User Management</li>
              </ul>
              <Link to="/login" className="btn btn-secondary">
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Join thousands of property owners and clients on PROSMART ESTATE</p>
            <div className="cta-actions">
              <Link to="/register" className="btn btn-white btn-lg">
                Create Account
              </Link>
              <Link to="/login" className="btn btn-outline-white btn-lg">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <Link to="/" className="hero-brand">
                <img src="/mainlogo.png" alt="PROSMART ESTATE" className="footer-logo" />
                <span className="brand-text">PROSMART ESTATE</span>
              </Link>
              <p>Premium Real Estate Management Platform</p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Platform</h4>
                <a href="#">About</a>
                <a href="#">Features</a>
                <a href="#">Pricing</a>
              </div>
              <div className="footer-column">
                <h4>Support</h4>
                <a href="#">Help Center</a>
                <a href="#">Contact</a>
                <a href="#">FAQ</a>
              </div>
              <div className="footer-column">
                <h4>Legal</h4>
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
                <a href="#">Policy</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
<p>&copy; 2026 PROSMART ESTATE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

