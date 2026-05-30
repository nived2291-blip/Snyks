import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState(localStorage.getItem('snyks_lang') || 'en');

  const changeLanguage = (langCode) => {
    setCurrentLanguage(langCode);
    localStorage.setItem('snyks_lang', langCode);
  };

  // Simple dictionary placeholder for translation safety
  const t = (key) => {
    const translations = {
      en: { searchPlaceholder: "Search sneakers...", clearAll: "Clear All", trending: "Trending Now", addToCart: "Add to Bag", menuHome: "Home", menuSaved: "Saved", menuBag: "Bag", menuProfile: "Profile" },
      hi: { searchPlaceholder: "स्नीकर्स खोजें...", clearAll: "सब साफ करें", trending: "अभी ट्रेंडिंग", addToCart: "बैग में जोड़ें", menuHome: "होम", menuSaved: "सेव्ड", menuBag: "बैग", menuProfile: "प्रोफाइल" }
    };
    return translations[currentLanguage]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <AuthContext.Provider value={{ user, loading, currentLanguage, changeLanguage, t }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
