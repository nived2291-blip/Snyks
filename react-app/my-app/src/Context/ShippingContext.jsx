import React, { createContext, useContext, useState, useEffect } from 'react';

const ShippingContext = createContext();

export function ShippingProvider({ children }) {
  const [shipping, setShipping] = useState(() => {
    const saved = localStorage.getItem('snyks_shipping');
    return saved ? JSON.parse(saved) : { fullName: '', phone: '', address: '', city: '', pinCode: '' };
  });

  useEffect(() => {
    localStorage.setItem('snyks_shipping', JSON.stringify(shipping));
  }, [shipping]);

  const updateShipping = (newDetails) => setShipping(newDetails);

  return (
    <ShippingContext.Provider value={{ shipping, updateShipping }}>
      {children}
    </ShippingContext.Provider>
  );
}

export function useShipping() { return useContext(ShippingContext); }
