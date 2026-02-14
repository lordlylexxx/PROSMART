import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import '../dashboard/Dashboard.css';

const SearchResultsPage = () => {
  const { units, loading } = useData();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [filteredUnits, setFilteredUnits] = useState([]);
  const [filters, setFilters] = useState({
    type: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    location: ''
  });
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    let results = units.filter(u => u.status === 'approved');
    
    // Apply search query
    if (query) {
      const q = query.toLowerCase();
      results = results.filter(u => 
        u.title.toLowerCase().includes(q) ||
        u.location.toLowerCase().includes(q) ||
        u.type.toLowerCase().includes(q) ||
        u.description?.toLowerCase().includes(q) ||
        u.building?.toLowerCase().includes(q)
      );
    }
    
    // Apply filters
    if (filters.type) {
      results = results.filter(u => u.type === filters.type);
    }
    if (filters.minPrice) {
      results = results.filter(u => u.price >= parseInt(filters.minPrice));
    }
    if (filters.maxPrice) {
      results = results.filter(u => u.price <= parseInt(filters.maxPrice));
    }
    if (filters.bedrooms) {
      results = results.filter(u => u.bedrooms >= parseInt(filters.bedrooms));
    }
    if (filters.location) {
      results = results.filter(u => 
        u.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    
    // Apply sorting
    if (sortBy === 'price-low') {
      results = [...results].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      results = [...results].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      results = [...results].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    
    setFilteredUnits(results);
  }, [query, units, filters, sortBy]);

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    setFilters({
      type: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      location: ''
    });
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
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h1>Search Results</h1>
            <p>{filteredUnits.length} properties found {query && `for "${query}"`}</p>
          </div>
        </div>

        <div className="search-results-layout">
          {/* Filters Sidebar */}
          <div className="search-filters">
            <div className="filter-panel">
              <h3>Filters</h3>
              
              <div className="filter-group">
                <label className="filter-label">Property Type</label>
                <select 
                  className="form-select"
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                >
                  <option value="">All Types</option>
                  <option value="Studio">Studio</option>
                  <option value="1BR">1 Bedroom</option>
                  <option value="2BR">2 Bedrooms</option>
                  <option value="3BR">3 Bedrooms</option>
                  <option value="4BR+">4+ Bedrooms</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Bedspace">Bedspace</option>
                </select>
              </div>

              <div className="filter-group">
                <label className="filter-label">Price Range (PHP)</label>
                <div className="price-inputs">
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  />
                  <span>to</span>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  />
                </div>
              </div>

              <div className="filter-group">
                <label className="filter-label">Bedrooms</label>
                <select 
                  className="form-select"
                  value={filters.bedrooms}
                  onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
                >
                  <option value="">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                </select>
              </div>

              <div className="filter-group">
                <label className="filter-label">Location</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Makati"
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                />
              </div>

              <button 
                className="btn btn-outline btn-sm"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="search-results-main">
            {/* Sort & View Options */}
            <div className="results-header">
              <span className="results-count">{filteredUnits.length} properties</span>
              <div className="results-actions">
                <select 
                  className="form-select sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {filteredUnits.length === 0 ? (
              <div className="empty-state-card">
                <div className="empty-state-icon">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                </div>
                <h3>No Properties Found</h3>
                <p>Try adjusting your search or filters to find more properties.</p>
                <button className="btn btn-primary" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="units-grid">
                {filteredUnits.map(unit => (
                  <div key={unit.id} className="unit-card-full">
                    <div className="unit-card-image">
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
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                          <circle cx="8.5" cy="8.5" r="1.5"></circle>
                          <polyline points="21 15 16 10 5 21"></polyline>
                        </svg>
                      </div>
                      
                      {/* Availability Badge */}
                      <span className={`unit-status-badge status-badge ${unit.availability}`}>
                        {unit.availability === 'available' ? 'Available' : unit.availability === 'booked' ? 'Rented' : 'Unavailable'}
                      </span>
                      
                      <div className="unit-card-price">₱{unit.price ? unit.price.toLocaleString() : '0'}/mo</div>
                      
                      {/* Image count indicator */}
                      {unit.images && unit.images.length > 1 && (
                        <div className="image-count-badge">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            <circle cx="8.5" cy="8.5" r="1.5"></circle>
                            <polyline points="21 15 16 10 5 21"></polyline>
                          </svg>
                          {unit.images.length}
                        </div>
                      )}
                    </div>
                    <div className="unit-card-body">
                      <h3 className="unit-card-title">{unit.title}</h3>
                      <p className="unit-card-location">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        {unit.location}
                      </p>
                      
                      <div className="unit-card-features">
                        <span className="unit-card-feature">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                          </svg>
                          {unit.bedrooms || 1} Bed
                        </span>
                        <span className="unit-card-feature">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 6l6 6-6 6V6z"></path>
                          </svg>
                          {unit.bathrooms || 1} Bath
                        </span>
                        <span className="unit-card-feature">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                          </svg>
                          {unit.area || 'N/A'} sqm
                        </span>
                      </div>

                      <div className="unit-card-actions">
                        <Link to={`/unit/${unit.id}`} className="btn btn-primary btn-sm">
                          View Details
                        </Link>
                        <Link to={`/inquiry/${unit.id}`} className="btn btn-outline btn-sm">
                          Inquire
                        </Link>
                      </div>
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
        .unit-card-image {
          position: relative;
          overflow: hidden;
        }
        
        .unit-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        
        .unit-card-full:hover .unit-card-image img {
          transform: scale(1.05);
        }
        
        .unit-status-badge {
          position: absolute;
          top: var(--space-md);
          left: var(--space-md);
          font-size: 11px;
          padding: 4px 10px;
        }
        
        .unit-status-badge.available {
          background: rgba(40, 167, 69, 0.9);
          color: white;
        }
        
        .unit-status-badge.booked {
          background: rgba(255, 165, 0, 0.9);
          color: white;
        }
        
        .unit-status-badge.unavailable {
          background: rgba(220, 53, 69, 0.9);
          color: white;
        }
        
        .image-count-badge {
          position: absolute;
          bottom: var(--space-md);
          left: var(--space-md);
          background: rgba(0, 0, 0, 0.7);
          color: white;
          padding: 4px 8px;
          border-radius: var(--radius-sm);
          font-size: 12px;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .unit-card-location {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .results-actions {
          display: flex;
          gap: var(--space-sm);
        }
        
        .sort-select {
          width: 180px;
        }
        
        @media (max-width: 768px) {
          .search-results-layout {
            grid-template-columns: 1fr;
          }
          
          .search-filters {
            position: static;
          }
          
          .results-header {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--space-md);
          }
          
          .sort-select {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default SearchResultsPage;

