import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        // Connects to your backend environment downstream
        setProducts([]); 
        setProductsLoading(false);
      } catch (error) {
        console.error("Inventory fetch failed:", error);
        setProductsLoading(false);
      }
    };
    fetchInventory();
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.some(item => item.id === product.id);
    if (exists) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const cartCount = cart.length;

  return (
    <CartContext.Provider value={{ products, productsLoading, cart, addToCart, cartCount, wishlist, toggleWishlist }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
