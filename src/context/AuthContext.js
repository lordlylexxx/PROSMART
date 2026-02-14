import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load user from token on app start
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('prosmart_token');
      if (token) {
        try {
          const response = await fetch('/api/auth/me', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });

          if (response.ok) {
            // Try parse JSON, but handle non-JSON responses gracefully
            let data = null;
            try {
              data = await response.json();
            } catch (e) {
              // Non-JSON response
              console.warn('Non-JSON /api/auth/me response');
            }
            if (data && data.user) setUser(data.user);
          } else {
            // Token expired or invalid
            localStorage.removeItem('prosmart_token');
            localStorage.removeItem('prosmart_user');
          }
        } catch (err) {
          console.error('Failed to load user:', err);
          localStorage.removeItem('prosmart_token');
          localStorage.removeItem('prosmart_user');
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
        .then(async res => {
          let data = null;
          try {
            data = await res.json();
          } catch (e) {
            // empty or non-JSON response
            const text = await res.text().catch(() => null);
            const msg = text || res.statusText || 'Login failed';
            setError(msg);
            return reject(new Error(msg));
          }

          if (res.ok && data && data.success) {
            localStorage.setItem('prosmart_token', data.token);
            localStorage.setItem('prosmart_user', JSON.stringify(data.user));
            setUser(data.user);
            setError(null);
            return resolve(data.user);
          }

          const errorMsg = (data && data.message) || 'Login failed';
          setError(errorMsg);
          return reject(new Error(errorMsg));
        })
        .catch(err => {
          console.error('Login error:', err);
          const errorMsg = 'Failed to connect to server';
          setError(errorMsg);
          reject(new Error(errorMsg));
        });
    });
  };

  const register = (userData) => {
    return new Promise((resolve, reject) => {
      fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      })
        .then(async res => {
          let data = null;
          try {
            data = await res.json();
          } catch (e) {
            const text = await res.text().catch(() => null);
            const msg = text || res.statusText || 'Registration failed';
            setError(msg);
            return reject(new Error(msg));
          }

          if (res.ok && data && data.success) {
            localStorage.setItem('prosmart_token', data.token);
            localStorage.setItem('prosmart_user', JSON.stringify(data.user));
            setUser(data.user);
            setError(null);
            return resolve(data.user);
          }

          const errorMsg = (data && data.message) || 'Registration failed';
          setError(errorMsg);
          return reject(new Error(errorMsg));
        })
        .catch(err => {
          console.error('Register error:', err);
          const errorMsg = 'Failed to connect to server';
          setError(errorMsg);
          reject(new Error(errorMsg));
        });
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('prosmart_token');
    localStorage.removeItem('prosmart_user');
    setError(null);
  };

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('prosmart_user', JSON.stringify(updatedUser));
  };

  const getToken = () => {
    return localStorage.getItem('prosmart_token');
  };

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    updateUser,
    getToken,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isOwner: user?.role === 'owner',
    isClient: user?.role === 'client'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;

