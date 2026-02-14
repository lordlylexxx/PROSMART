import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext(null);

// API Base URL - Point to Render backend
const API_URL = 'https://prosmart-api.onrender.com/api';

// Initial mock data - used as fallback when API is not available
const initialUnits = [
  {
    id: '1',
    ownerId: '2',
    title: 'MONARCH PARKSUITES - Unit 1002',
    location: 'Paranaque',
    price: 20000,
    type: '1BR',
    bedrooms: 1,
    bathrooms: 1,
    area: '34',
    description: '1BR with Balcony unit at BALMORAL SUITES. 34 sqm floor area. Ready for move-in.',
    features: ['Gym', 'Pool', 'Parking'],
    images: ['ProSmart Estate - Win Marketing/PARANAQUE AREA/MONARCH - BALMORAL 1710/535435469_2713942248804020_726242950604276777_n.jpg'],
    status: 'approved',
    availability: 'available',
    building: 'BALMORAL SUITES',
    unitNumber: '1002',
    furnishing: 'Fully Furnished',
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    ownerId: '2',
    title: 'BAYSHORE 2 - Unit 1601',
    location: 'Paranaque',
    price: 45000,
    type: '3BR',
    bedrooms: 3,
    bathrooms: 2,
    area: '85',
    description: '3BR unit at BAYSHORE 2. 85 sqm floor area. Ready for move-in.',
    features: ['Gym', 'Pool', 'Security'],
    images: ['ProSmart Estate - Win Marketing/PARANAQUE AREA/BAYSHORE 2 - 16F 1BR/535790548_1327743412107380_372424262236632259_n.jpg'],
    status: 'approved',
    availability: 'available',
    building: 'BAYSHORE 2',
    unitNumber: '1601',
    furnishing: 'Fully Furnished',
    createdAt: '2024-01-20T14:30:00Z'
  },
  {
    id: '3',
    ownerId: '2',
    title: 'OAK HARBOR - Unit 501',
    location: 'Paranaque',
    price: 35000,
    type: '2BR',
    bedrooms: 2,
    bathrooms: 2,
    area: '65',
    description: '2BR unit at OAK HARBOR. 65 sqm floor area. Ready for move-in.',
    features: ['Balcony', 'Parking', '24/7 Security'],
    images: ['ProSmart Estate - Win Marketing/PARANAQUE AREA/OAK HARBOR/537025271_1167015621927692_1893137522809911807_n.jpg'],
    status: 'approved',
    availability: 'available',
    building: 'OAK HARBOR',
    unitNumber: '501',
    furnishing: 'Fully Furnished',
    createdAt: '2024-01-18T09:15:00Z'
  },
  {
    id: '4',
    ownerId: '2',
    title: '100 WEST - Unit 2301',
    location: 'Makati',
    price: 33000,
    type: '2BR',
    bedrooms: 2,
    bathrooms: 1,
    area: '55',
    description: '2BR unit at 100 WEST. 55 sqm floor area. Ready for move-in.',
    features: ['Gym', 'Pool', 'City View'],
    images: ['ProSmart Estate - Win Marketing/MAKATI AREA/100 WEST - 2BR 33k/537025271_650823831402016_1248897239049427037_n.jpg'],
    status: 'approved',
    availability: 'available',
    building: '100 WEST',
    unitNumber: '2301',
    furnishing: 'Fully Furnished',
    createdAt: '2024-01-22T11:00:00Z'
  },
  {
    id: '5',
    ownerId: '2',
    title: 'SIGNA DESIGNER RESIDENCES - Unit 1201',
    location: 'Makati',
    price: 55000,
    type: '2BR',
    bedrooms: 2,
    bathrooms: 2,
    area: '75',
    description: 'Designer 2BR unit at SIGNA. 75 sqm floor area. Premium finishes.',
    features: ['Gym', 'Pool', 'Concierge', 'City View'],
    images: ['ProSmart Estate - Win Marketing/MAKATI AREA/SIGNA DESIGNER RESIDENCES/537497731_1820982021964472_3137562396549576898_n.jpg'],
    status: 'approved',
    availability: 'available',
    building: 'SIGNA DESIGNER RESIDENCES',
    unitNumber: '1201',
    furnishing: 'Fully Furnished',
    createdAt: '2024-01-25T08:00:00Z'
  },
  {
    id: '6',
    ownerId: '2',
    title: 'THE RISE - Unit 3101',
    location: 'Makati',
    price: 28000,
    type: '1BR',
    bedrooms: 1,
    bathrooms: 1,
    area: '42',
    description: '1BR unit at THE RISE. 42 sqm floor area. Ready for move-in.',
    features: ['Gym', 'Pool', 'Security'],
    images: ['ProSmart Estate - Win Marketing/MAKATI AREA/THE RISE/537649056_2417894801959609_723528685510718731_n.jpg'],
    status: 'approved',
    availability: 'available',
    building: 'THE RISE',
    unitNumber: '3101',
    furnishing: 'Fully Furnished',
    createdAt: '2024-01-28T10:30:00Z'
  }
];

const initialInquiries = [
  {
    id: '1',
    unitId: '1',
    clientId: '3',
    clientName: 'Jane Client',
    clientEmail: 'client@prosmart.com',
    message: 'Interested in scheduling a viewing. Available this weekend.',
    preferredDate: '2024-01-25',
    status: 'pending',
    createdAt: '2024-01-21T10:00:00Z'
  }
];

const initialBookings = [
  {
    id: '1',
    unitId: '1',
    unitTitle: 'Luxury Penthouse in Downtown',
    clientId: '3',
    clientName: 'Jane Client',
    ownerId: '2',
    viewingDate: '2024-01-25',
    viewingTime: '10:00 AM',
    status: 'confirmed',
    contractStatus: 'pending',
    createdAt: '2024-01-21T10:00:00Z'
  }
];

const initialContracts = [
  {
    id: '1',
    bookingId: '1',
    unitId: '1',
    clientId: '3',
    ownerId: '2',
    terms: '12 months lease',
    rent: 3500,
    deposit: 7000,
    startDate: '2024-02-01',
    endDate: '2025-01-31',
    status: 'pending',
    clientSigned: false,
    ownerSigned: false,
    createdAt: '2024-01-21T15:00:00Z'
  }
];

const initialNotifications = [
  {
    id: '1',
    userId: '2',
    title: 'New Inquiry',
    message: 'Jane Client is interested in your property "Luxury Penthouse in Downtown"',
    type: 'inquiry',
    read: false,
    createdAt: '2024-01-21T10:00:00Z'
  },
  {
    id: '2',
    userId: '2',
    title: 'Booking Confirmed',
    message: 'Viewing scheduled for Luxury Penthouse on Jan 25, 2024 at 10:00 AM',
    type: 'booking',
    read: true,
    createdAt: '2024-01-21T11:00:00Z'
  },
  {
    id: '3',
    userId: '3',
    title: 'Booking Confirmed',
    message: 'Your viewing for Luxury Penthouse is confirmed for Jan 25, 2024 at 10:00 AM',
    type: 'booking',
    read: false,
    createdAt: '2024-01-21T11:00:00Z'
  }
];

// Helper to get auth token
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Helper for API calls
const apiCall = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API request failed');
    }

    return await response.json();
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    throw error;
  }
};

export const DataProvider = ({ children }) => {
  const [units, setUnits] = useState(initialUnits);
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [bookings, setBookings] = useState(initialBookings);
  const [contracts, setContracts] = useState(initialContracts);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch listings from API on mount
  useEffect(() => {
    const fetchListings = async () => {
      try {
        setLoading(true);
        const data = await apiCall('/listings');
        if (data.listings && Array.isArray(data.listings)) {
          // Transform MongoDB listings to match frontend format
          const transformedListings = data.listings.map(listing => ({
            id: listing._id,
            ownerId: listing.owner?._id || listing.owner,
            title: listing.title,
            location: listing.location,
            price: listing.price,
            type: listing.type,
            bedrooms: listing.bedrooms,
            bathrooms: listing.bathrooms,
            area: listing.area,
            description: listing.description,
            features: listing.features || [],
            images: listing.images || [],
            status: listing.status,
            availability: listing.availability,
            building: listing.building,
            unitNumber: listing.unitNumber,
            furnishing: listing.furnishing,
            createdAt: listing.createdAt,
            rejectionReason: listing.rejectionReason
          }));
          setUnits(transformedListings);
        }
      } catch (err) {
        console.log('Using mock data - API not available');
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  // Unit Operations - API based
  const fetchUnits = async () => {
    try {
      const data = await apiCall('/listings');
      if (data.listings && Array.isArray(data.listings)) {
        const transformedListings = data.listings.map(listing => ({
          id: listing._id,
          ownerId: listing.owner?._id || listing.owner,
          title: listing.title,
          location: listing.location,
          price: listing.price,
          type: listing.type,
          bedrooms: listing.bedrooms,
          bathrooms: listing.bathrooms,
          area: listing.area,
          description: listing.description,
          features: listing.features || [],
          images: listing.images || [],
          status: listing.status,
          availability: listing.availability,
          building: listing.building,
          unitNumber: listing.unitNumber,
          furnishing: listing.furnishing,
          createdAt: listing.createdAt
        }));
        setUnits(transformedListings);
      }
    } catch (err) {
      console.error('Error fetching units:', err);
    }
  };

  const addUnit = async (unitData) => {
    try {
      const data = await apiCall('/listings', {
        method: 'POST',
        body: JSON.stringify(unitData)
      });
      if (data.listing) {
        await fetchUnits();
        return data.listing;
      }
    } catch (err) {
      // Fallback to local
      const newUnit = {
        id: String(units.length + 1),
        ...unitData,
        status: 'pending',
        availability: 'available',
        createdAt: new Date().toISOString()
      };
      setUnits([...units, newUnit]);
      return newUnit;
    }
  };

  const updateUnit = async (unitId, updates) => {
    try {
      const data = await apiCall(`/listings/${unitId}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      if (data.listing) {
        await fetchUnits();
        return data.listing;
      }
    } catch (err) {
      // Fallback to local
      setUnits(units.map(u => 
        u.id === unitId ? { ...u, ...updates, status: 'pending' } : u
      ));
      return true;
    }
  };

  const approveUnit = async (unitId) => {
    try {
      await apiCall(`/listings/admin/approve/${unitId}`, {
        method: 'PUT'
      });
      await fetchUnits();
      return true;
    } catch (err) {
      setUnits(units.map(u => 
        u.id === unitId ? { ...u, status: 'approved' } : u
      ));
      return true;
    }
  };

  const rejectUnit = async (unitId, reason) => {
    try {
      await apiCall(`/listings/admin/reject/${unitId}`, {
        method: 'PUT',
        body: JSON.stringify({ reason })
      });
      await fetchUnits();
      return true;
    } catch (err) {
      setUnits(units.map(u => 
        u.id === unitId ? { ...u, status: 'rejected', rejectionReason: reason } : u
      ));
      return true;
    }
  };

  const getUnitsByOwner = (ownerId) => {
    return units.filter(u => u.ownerId === ownerId);
  };

  // Get single unit by ID
  const getUnitById = async (unitId) => {
    // First check local state
    const localUnit = units.find(u => u.id === unitId);
    if (localUnit) return localUnit;

    // If not found locally, try API
    try {
      const data = await apiCall(`/listings/${unitId}`);
      if (data.listing) {
        return {
          id: data.listing._id,
          ownerId: data.listing.owner?._id || data.listing.owner,
          title: data.listing.title,
          location: data.listing.location,
          price: data.listing.price,
          type: data.listing.type,
          bedrooms: data.listing.bedrooms,
          bathrooms: data.listing.bathrooms,
          area: data.listing.area,
          description: data.listing.description,
          features: data.listing.features || [],
          images: data.listing.images || [],
          status: data.listing.status,
          availability: data.listing.availability,
          building: data.listing.building,
          unitNumber: data.listing.unitNumber,
          furnishing: data.listing.furnishing,
          createdAt: data.listing.createdAt
        };
      }
    } catch (err) {
      console.error('Error fetching unit:', err);
    }
    return null;
  };

  // Inquiry Operations
  const addInquiry = async (inquiryData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newInquiry = {
          id: String(inquiries.length + 1),
          ...inquiryData,
          status: 'pending',
          createdAt: new Date().toISOString()
        };
        setInquiries([...inquiries, newInquiry]);
        
        // Add notification for owner
        const ownerNotification = {
          id: String(notifications.length + 1),
          userId: inquiryData.ownerId,
          title: 'New Inquiry',
          message: `${inquiryData.clientName} is interested in your property`,
          type: 'inquiry',
          read: false,
          createdAt: new Date().toISOString()
        };
        setNotifications([...notifications, ownerNotification]);
        
        resolve(newInquiry);
      }, 500);
    });
  };

  const getInquiriesByClient = (clientId) => {
    return inquiries.filter(i => i.clientId === clientId);
  };

  const getInquiriesByUnit = (unitId) => {
    return inquiries.filter(i => i.unitId === unitId);
  };

  const updateInquiryStatus = (inquiryId, status) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setInquiries(inquiries.map(i => 
          i.id === inquiryId ? { ...i, status } : i
        ));
        resolve(true);
      }, 300);
    });
  };

  // Booking Operations
  const createBooking = (bookingData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const unit = units.find(u => u.id === bookingData.unitId);
        const newBooking = {
          id: String(bookings.length + 1),
          ...bookingData,
          unitTitle: unit?.title || 'Unknown Unit',
          status: 'confirmed',
          contractStatus: 'pending',
          createdAt: new Date().toISOString()
        };
        setBookings([...bookings, newBooking]);
        
        // Add notification for client
        const clientNotification = {
          id: String(notifications.length + 1),
          userId: bookingData.clientId,
          title: 'Booking Confirmed',
          message: `Your viewing for ${newBooking.unitTitle} is confirmed`,
          type: 'booking',
          read: false,
          createdAt: new Date().toISOString()
        };
        setNotifications([...notifications, clientNotification]);
        
        resolve(newBooking);
      }, 500);
    });
  };

  const getBookingsByClient = (clientId) => {
    return bookings.filter(b => b.clientId === clientId);
  };

  const getBookingsByOwner = (ownerId) => {
    return bookings.filter(b => b.ownerId === ownerId);
  };

  const updateBookingStatus = (bookingId, status) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setBookings(bookings.map(b => 
          b.id === bookingId ? { ...b, status } : b
        ));
        resolve(true);
      }, 300);
    });
  };

  // Contract Operations
  const createContract = (contractData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newContract = {
          id: String(contracts.length + 1),
          ...contractData,
          status: 'pending',
          clientSigned: false,
          ownerSigned: false,
          createdAt: new Date().toISOString()
        };
        setContracts([...contracts, newContract]);
        resolve(newContract);
      }, 500);
    });
  };

  const signContract = (contractId, role) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setContracts(contracts.map(c => 
          c.id === contractId 
            ? { ...c, [role === 'client' ? 'clientSigned' : 'ownerSigned']: true }
            : c
        ));
        resolve(true);
      }, 300);
    });
  };

  const getContractsByClient = (clientId) => {
    return contracts.filter(c => c.clientId === clientId);
  };

  const getContractsByOwner = (ownerId) => {
    return contracts.filter(c => c.ownerId === ownerId);
  };

  // Notification Operations
  const getNotifications = (userId) => {
    return notifications.filter(n => n.userId === userId);
  };

  const markNotificationRead = (notificationId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setNotifications(notifications.map(n => 
          n.id === notificationId ? { ...n, read: true } : n
        ));
        resolve(true);
      }, 100);
    });
  };

  const markAllNotificationsRead = (userId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setNotifications(notifications.map(n => 
          n.userId === userId ? { ...n, read: true } : n
        ));
        resolve(true);
      }, 100);
    });
  };

  // Statistics
  const getStats = (role, userId) => {
    const allUnits = role === 'owner' ? getUnitsByOwner(userId) : units;
    const pendingUnits = allUnits.filter(u => u.status === 'pending').length;
    const approvedUnits = allUnits.filter(u => u.status === 'approved').length;
    const bookedUnits = allUnits.filter(u => u.availability === 'booked').length;
    
    const allInquiries = role === 'client' 
      ? getInquiriesByClient(userId)
      : role === 'owner'
        ? inquiries.filter(i => allUnits.some(u => u.id === i.unitId))
        : inquiries;
    
    const activeInquiries = allInquiries.filter(i => i.status === 'pending').length;
    
    const allBookings = role === 'client'
      ? getBookingsByClient(userId)
      : role === 'owner'
        ? getBookingsByOwner(userId)
        : bookings;

    return {
      totalUnits: allUnits.length,
      pendingUnits,
      approvedUnits,
      bookedUnits,
      totalInquiries: allInquiries.length,
      activeInquiries,
      totalBookings: allBookings.length,
      todayBookings: allBookings.filter(b => {
        const today = new Date().toISOString().split('T')[0];
        return b.viewingDate === today;
      }).length
    };
  };

  const value = {
    units,
    inquiries,
    bookings,
    contracts,
    notifications,
    loading,
    error,
    fetchUnits,
    addUnit,
    updateUnit,
    approveUnit,
    rejectUnit,
    getUnitsByOwner,
    getUnitById,
    addInquiry,
    getInquiriesByClient,
    getInquiriesByUnit,
    updateInquiryStatus,
    createBooking,
    getBookingsByClient,
    getBookingsByOwner,
    updateBookingStatus,
    createContract,
    signContract,
    getContractsByClient,
    getContractsByOwner,
    getNotifications,
    markNotificationRead,
    markAllNotificationsRead,
    getStats
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export default DataContext;

