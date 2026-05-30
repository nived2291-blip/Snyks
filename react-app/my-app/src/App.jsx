import React, { useState } from 'react';
import { Link, useNavigate, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useCart } from './Context/CartContext.jsx';
import { useAuth } from './Context/AuthContext.jsx';
import { useTheme } from './Context/ThemeContext.jsx'; 
import Cart from './Pages/Cart.jsx';
import Login from './Pages/Login.jsx';
import Search from './Pages/Search.jsx';
import ProductDetails from './Pages/ProductDetails.jsx';
import Checkout from './Pages/Checkout.jsx';
import HeroSlider from './Pages/HeroSlider.jsx'; 
import AdminDashboard from './Pages/AdminDashboard.jsx';
import UserProfile from './Pages/UserProfile.jsx';
import Wishlist from './Pages/Wishlist.jsx';
import Auth from './Pages/Auth.jsx'; 
import LanguageSelectorModal from './Components/LanguageSelectorModal.jsx';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [maxPrice, setMaxPrice] = useState(25000);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [isHeaderLangMenuOpen, setIsHeaderLangMenuOpen] = useState(false);
  
  const { products, productsLoading, addToCart, cartCount, wishlist, toggleWishlist } = useCart(); 
  const { user, loading, currentLanguage, changeLanguage, t } = useAuth();
  const { themeMode } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesBrand = selectedBrand === 'All' || product.brand === selectedBrand;
    const matchesPrice = product.price <= maxPrice;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesBrand && matchesPrice && matchesSearch;
  });

  const isAnyFilterActive = selectedCategory !== 'All' || selectedBrand !== 'All' || maxPrice < 25000;

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedBrand('All');
    setMaxPrice(25000);
  };

  const getIconColor = (path) => location.pathname === path ? 'stroke-amber-400 text-amber-400' : 'stroke-slate-400 text-transparent';
  const getTextColor = (path) => location.pathname === path ? 'text-amber-400 font-black' : 'text-slate-400 font-medium';

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-amber-400 font-sans font-black tracking-widest text-xs">
        LOADING ENGINE LAYER...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans pb-20 transition-colors duration-200">
      
      <LanguageSelectorModal />

      {/* Top Header Controls - Wrapped to hide on login */}
      {location.pathname !== '/login' && (
        <nav className="bg-slate-900 text-white sticky top-0 z-40 p-4 shadow-md">
          <div className="max-w-7xl mx-auto flex flex-col gap-3">
            <div className="flex justify-between items-center relative">
              <Link to="/" className="text-2xl font-black tracking-tighter text-amber-400" onClick={resetFilters}>
                snyks<span className="text-white text-xs font-normal">.in</span>
              </Link>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                  <button 
                    type="button"
                    onClick={() => setIsHeaderLangMenuOpen(!isHeaderLangMenuOpen)}
                    className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white border border-slate-700/40 active:scale-95 transition-transform"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-.778.099-1.533.284-2.253" />
                    </svg>
                  </button>

                  {isHeaderLangMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setIsHeaderLangMenuOpen(false)}></div>
                      <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-xl py-1.5 z-50 border border-slate-100 flex flex-col animate-in fade-in slide-in-from-top-2 duration-150">
                        {[
                          { code: 'en', label: 'English' },
                          { code: 'hi', label: 'हिन्दी' },
                          { code: 'ml', label: 'മലയാളം' },
                          { code: 'ta', label: 'தமிழ்' },
                          { code: 'ar', label: 'العربية' }
                        ].map(lang => (
                          <button
                            key={lang.code}
                            onClick={() => {
                              changeLanguage(lang.code);
                              setIsHeaderLangMenuOpen(false);
                            }}
                            className={`px-4 py-2 text-left text-xs font-bold transition-colors ${
                              currentLanguage === lang.code 
                                ? 'bg-amber-400 text-slate-900' 
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {lang.label}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {user && user.role === 'admin' && (
                  <Link to="/admin" className="text-[10px] bg-amber-400 text-slate-900 font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                    Admin
                  </Link>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-2 relative">
              <form onSubmit={handleSearchSubmit} className="flex-1 relative">
                <input
                  type="text"
                  placeholder={t('searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-800 text-white placeholder-slate-500 pl-4 pr-10 py-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400/50 border border-transparent"
                />
                <button type="submit" className="absolute right-3.5 top-3 text-slate-400 text-xs">⌕</button>
              </form>

              {location.pathname === '/' && (
                <button 
                  onClick={() => setIsFilterDrawerOpen(true)}
                  className={`p-2.5 text-xs rounded-xl border flex items-center justify-center gap-1.5 font-bold transition-all ${
                    isAnyFilterActive ? 'bg-amber-400 border-amber-400 text-slate-900' : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 18H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 12h7.5" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </nav>
      )}

      <main className="flex-1 p-4 max-w-7xl w-full mx-auto">
        <Routes>
          <Route path="/" element={
            <>
              <HeroSlider />
              
              <div className="mt-5 min-h-[32px]">
                {isAnyFilterActive ? (
                  <div className="flex justify-between items-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-3 py-2 rounded-xl text-[11px] font-bold shadow-sm transition-colors">
                    <div className="flex flex-wrap gap-1.5 items-center">
                      <span className="text-slate-400 font-medium">Applied:</span>
                      {selectedCategory !== 'All' && (
                        <span className="bg-slate-900 dark:bg-slate-800 text-white px-2 py-0.5 rounded-md text-[10px] font-extrabold flex items-center gap-1">
                          {selectedCategory}
                          <button onClick={() => setSelectedCategory('All')} className="text-amber-400 ml-0.5">✕</button>
                        </span>
                      )}
                      {selectedBrand !== 'All' && (
                        <span className="bg-slate-900 dark:bg-slate-800 text-white px-2 py-0.5 rounded-md text-[10px] font-extrabold flex items-center gap-1">
                          {selectedBrand.split(' ')[0]}
                          <button onClick={() => setSelectedBrand('All')} className="text-amber-400 ml-0.5">✕</button>
                        </span>
                      )}
                      {maxPrice < 25000 && (
                        <span className="bg-slate-900 dark:bg-slate-800 text-white px-2 py-0.5 rounded-md text-[10px] font-extrabold flex items-center gap-1">
                          &le; ₹{maxPrice.toLocaleString('en-IN')}
                          <button onClick={() => setMaxPrice(25000)} className="text-amber-400 ml-0.5">✕</button>
                        </span>
                      )}
                    </div>
                    <button onClick={resetFilters} className="text-red-500 font-black uppercase text-[9px] tracking-wider shrink-0 bg-red-50 dark:bg-red-950/30 px-2 py-1 rounded-md">
                      {t('clearAll')}
                    </button>
                  </div>
                ) : (
                  <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 pl-1">
                    {t('trending')}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3.5 mt-2.5">
                {productsLoading ? (
                  <div className="col-span-2 text-center text-xs font-bold text-slate-400 py-10">
                    Synchronizing Product Stream...
                  </div>
                ) : filteredProducts.length === 0 ? (
                  <div className="col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-10 text-center text-xs font-bold text-slate-400 shadow-sm transition-colors">
                    No shoes found. Open the Admin Panel to add your first product!
                  </div>
                ) : (
                  filteredProducts.map(product => {
                    const defaultCartKey = { ...product, cartUniqueId: `${product.id}-9-Standard`, selectedSize: 9, selectedColor: 'Standard' };
                    const isWishlisted = wishlist.some(item => item.id === product.id);
                    const displayImage = product.images && product.images.length > 0 ? product.images[0] : product.image;

                    return (
                      <div key={product.id} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between p-3 relative shadow-sm transition-colors">
                        <button onClick={() => toggleWishlist(product)} className="absolute top-2.5 right-2.5 z-10 w-8 h-8 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm">
                          <svg xmlns="http://www.w3.org/2000/svg" fill={isWishlisted ? "#ef4444" : "transparent"} viewBox="0 0 24 24" strokeWidth="2" stroke={isWishlisted ? "#ef4444" : "#64748b"} className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.7 9-12z" />
                          </svg>
                        </button>

                        {product.badge && <span className="absolute top-2.5 left-2.5 bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">{product.badge}</span>}
                        
                        <Link to={`/product/${product.id}`} className="block">
                          <div className="bg-slate-50/70 dark:bg-slate-950 h-32 p-3 flex items-center justify-center rounded-xl transition-colors">
                            <img src={displayImage} alt={product.name} className="max-w-full max-h-full object-contain mix-blend-multiply dark:mix-blend-normal" />
                          </div>
                          <div className="mt-2 space-y-0.5">
                            <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">{product.brand}</span>
                            <h3 className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 line-clamp-1">{product.name}</h3>
                            <span className="text-sm font-black text-slate-900 dark:text-amber-400 block">₹{product.price.toLocaleString('en-IN')}</span>
                          </div>
                        </Link>
                        
                        <button onClick={() => { addToCart(defaultCartKey); alert("Added to your bag!"); }} className="w-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-[10px] font-bold py-2.5 rounded-xl mt-3.5 uppercase tracking-widest">
                          {t('addToCart')}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>

              <footer className="mt-12 mb-4 border-t border-slate-200/60 dark:border-slate-800 pt-6 text-center space-y-3">
                <div className="text-[9px] text-slate-300 dark:text-slate-600 font-bold uppercase tracking-widest">&copy; {new Date().getFullYear()} Snyks India.</div>
              </footer>
            </>
          } />

          <Route path="/search" element={<Search />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/login" element={user ? <Navigate to="/profile" replace /> : <Auth />} />
          <Route path="/admin" element={user && user.role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" replace />} />
          <Route path="/profile" element={user ? <UserProfile /> : <Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      {/* SYSTEM BOTTOM NAVIGATION BAR DOCK - Wrapped to hide on login */}
      {location.pathname !== '/login' && (
        <div className="fixed bottom-0 left-0 right-0 h-16 bg-slate-900 border-t border-slate-800/60 flex items-center justify-around text-center z-40 px-2 shadow-2xl backdrop-blur-md bg-opacity-95">
          <button onClick={() => navigate('/')} className="flex flex-col items-center justify-center w-14 group">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" className={`w-5 h-5 transition-colors ${getIconColor('/')}`}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
            <span className={`text-[9px] uppercase font-black mt-1 tracking-wider transition-colors ${getTextColor('/')}`}>{t('menuHome')}</span>
          </button>

          <button onClick={() => navigate('/wishlist')} className="flex flex-col items-center justify-center w-14 relative group">
            <svg xmlns="http://www.w3.org/2000/svg" fill={location.pathname === '/wishlist' ? "#f59e0b" : "none"} viewBox="0 0 24 24" strokeWidth="2" className={`w-5 h-5 transition-colors ${location.pathname === '/wishlist' ? 'stroke-amber-400' : 'stroke-slate-400'}`}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.7 9-12z" />
            </svg>
            <span className={`text-[9px] uppercase font-black mt-1 tracking-wider transition-colors ${getTextColor('/wishlist')}`}>{t('menuSaved')}</span>
            {wishlist.length > 0 && <span className="absolute top-0.5 right-2.5 bg-red-500 text-white font-black text-[8px] h-3.5 min-w-3.5 rounded-full flex items-center justify-center">{wishlist.length}</span>}
          </button>

          <button onClick={() => navigate('/cart')} className="flex flex-col items-center justify-center w-14 relative group">
            <svg xmlns="http://www.w3.org/2000/xl" fill="none" viewBox="0 0 24 24" strokeWidth="2" className={`w-5 h-5 transition-colors ${getIconColor('/cart')}`}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
            </svg>
            <span className={`text-[9px] uppercase font-black mt-1 tracking-wider transition-colors ${getTextColor('/cart')}`}>{t('menuBag')}</span>
            {cartCount > 0 && <span className="absolute top-0.5 right-2.5 bg-amber-400 text-slate-900 font-black text-[8px] h-3.5 min-w-3.5 rounded-full flex items-center justify-center">{cartCount}</span>}
          </button>

          <button onClick={() => navigate('/profile')} className="flex flex-col items-center justify-center w-14 group">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" className={`w-5 h-5 transition-colors ${getIconColor('/profile')}`}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 01-7.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
            <span className={`text-[9px] uppercase font-black mt-1 tracking-wider transition-colors ${getTextColor('/profile')}`}>{t('menuProfile')}</span>
          </button>
        </div>
      )}

    </div>
  );
}
