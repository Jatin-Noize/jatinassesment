import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    // Check localStorage on mount
    const savedAuth = localStorage.getItem('isAuthenticated');
    const savedPhone = localStorage.getItem('phoneNumber');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
      setPhoneNumber(savedPhone);
    }
  }, []);

  const login = (phone) => {
    setIsAuthenticated(true);
    setPhoneNumber(phone);
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('phoneNumber', phone);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setPhoneNumber('');
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('phoneNumber');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, phoneNumber, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);