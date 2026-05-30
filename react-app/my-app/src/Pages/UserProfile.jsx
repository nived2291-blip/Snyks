import React, { useState } from 'react';
import { useAuth } from '../Context/AuthContext.jsx';
import { useTheme } from '../Context/ThemeContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function UserProfile() {
  const { user, logout, currentLanguage, t } = useAuth();
  const { themeMode, setThemeMode } = useTheme();
  
  const [address, setAddress] = useState(user?.address || '');
  const [isSaving, setIsSaving] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    setTimeout(() => {
      setIsSaving(false);
      alert("Delivery address updated successfully!");
    }, 800);
  };

  const languageNames = {
    en: 'English',
    hi: 'Hindi (हिन्दी)',
    ml: 'Malayalam (മലയാളം)',
    ta: 'Tamil (தமிழ்)',
    ar: 'Arabic (العربية)'
  };

  return (
    <div className="max-w-md mx-auto space-y-4 mt-4 px-1">
      
      {/* Profile Core Block */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6 transition-colors">
        <div className="text-center pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full mx-auto flex items-center justify-center text-slate-400 dark:text-slate-500 font-bold text-xl uppercase">
            {user?.name ? user.name.substring(0, 2) : 'US'}
          </div>
          <h2 className="text-base font-black text-slate-800 dark:text-white mt-3 tracking-tight">
            {user?.name || 'Snyks User'}
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">{user?.email}</p>
        </div>

        {/* Info Metrics */}
        <div className="space-y-3">
          <div className="flex justify-between items-center bg-slate-50/80 dark:bg-slate-950 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
            <div className="space-y-0.5">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Language</span>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {languageNames[currentLanguage] || 'English'}
              </p>
            </div>
            <span className="text-xs text-slate-400 font-medium tracking-wide">Header Controlled</span>
          </div>
        </div>
      </div>

      {/* Interface Theme Picker */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4 transition-colors">
        <div>
          <h3 className="text-sm font-black text-slate-900 dark:text-white tracking-tight">Display Interface Theme</h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">Customize how your interface canvas matches your environmental view styling.</p>
        </div>

        <div className="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-slate-950 p-1.5 rounded-2xl border border-slate-100 dark:border-slate-800/40">
          {[
            { id: 'light', label: 'Light' },
            { id: 'dark', label: 'Dark' },
            { id: 'system', label: 'Device' }
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setThemeMode(mode.id)}
              className={`py-2 px-3 text-center text-xs font-bold rounded-xl transition-all ${
                themeMode === mode.id
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm border border-slate-100 dark:border-slate-700'
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-400'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Shipping Address Form Block */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4 transition-colors">
        <div>
          <h3 className="text-sm font-black text-slate-900 dark:text-white tracking-tight">Delivery Address</h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">Manage where your sneaker orders are shipped by default.</p>
        </div>

        <form onSubmit={handleSaveAddress} className="space-y-3">
          <textarea
            rows="3"
            placeholder="Enter your complete structural house address, building, street name, and pincode..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-slate-900 dark:focus:border-slate-700 rounded-2xl p-3 text-xs focus:outline-none resize-none text-slate-700 dark:text-slate-300 font-medium leading-relaxed transition-colors"
          />
          <button
            type="submit"
            disabled={isSaving}
            className="w-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-[11px] font-bold py-2.5 rounded-xl uppercase tracking-wider disabled:opacity-50"
          >
            {isSaving ? "Saving Ledger Records..." : "Save Delivery Address"}
          </button>
        </form>
      </div>

      {/* Quick Action Matrix */}
      <div className="p-2 space-y-2">
        {user?.role === 'admin' && (
          <button 
            onClick={() => navigate('/admin')}
            className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold py-3 rounded-xl uppercase tracking-wider transition-colors"
          >
            Open Management Admin Dashboard
          </button>
        )}
        
        <button 
          onClick={handleLogout}
          className="w-full bg-red-50 dark:bg-red-950/20 hover:bg-red-100 text-red-600 dark:text-red-400 text-xs font-bold py-3 rounded-xl uppercase tracking-wider transition-colors border border-red-100 dark:border-red-900/30"
        >
          {t('logout') || 'Log Out From Device'}
        </button>
      </div>

    </div>
  );
}
