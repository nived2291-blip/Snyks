import React from 'react';
import { useAuth } from '../Context/AuthContext.jsx';

function LanguageSelectorModal() {
  const { currentLanguage, changeLanguage } = useAuth();

  // If 'snyks_lang' is already established in localStorage, do not render this overlay modal
  const hasChosenLanguage = localStorage.getItem('snyks_lang');
  if (hasChosenLanguage) return null;

  const languages = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
    { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
    { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
    { code: 'ar', label: 'Arabic', native: 'العربية' }
  ];

  const handleLanguageSelect = (langCode) => {
    try {
      // 1. Save it to local memory immediately so the modal disappears next render cycle
      localStorage.setItem('snyks_lang', langCode);
      // 2. Fire the state changer from AuthContext
      changeLanguage(langCode);
    } catch (error) {
      console.error("Language setting failed:", error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl space-y-5 border border-slate-100 text-center animate-in zoom-in-95 duration-200">
        
        <div>
          <div className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-1">Language Setup</div>
          <h2 className="text-lg font-black text-slate-900 tracking-tight">Choose Your Language</h2>
          <p className="text-xs text-slate-400 mt-1 font-medium">Select a preferred language to start exploring snyks.in</p>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => handleLanguageSelect(lang.code)}
              className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:border-slate-900 bg-slate-50 hover:bg-slate-950 text-slate-700 hover:text-white transition-all flex items-center justify-between font-bold text-xs"
            >
              <span>{lang.native}</span>
              <span className="text-[10px] opacity-60 font-normal">{lang.label}</span>
            </button>
          ))}
        </div>
        
      </div>
    </div>
  );
}

// MOVED THE EXPORT TO THE BOTTOM HERE:
export default LanguageSelectorModal;
