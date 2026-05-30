import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Auth() {
  const [isRegistering, setIsRegistering] = useState(true);
  const [isOtpView, setIsOtpView] = useState(false);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const baseUrl = 'http://192.0.0.4:5000';
    const endpoint = isRegistering ? '/api/register' : '/api/login';

    try {
      const response = await fetch(`${baseUrl}${endpoint}`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (response.ok) {
        if (isRegistering) {
          // After registration, move to sign in screen
          setIsRegistering(false);
          setFormData({ username: '', email: '', password: '' });
        } else {
          // After login, move to OTP verification
          setIsOtpView(true);
        }
      } else {
        alert(data.message || 'Authentication sequence failed.');
      }
    } catch (err) {
      console.error('Connection Attempt Failed:', err);
      alert(`Pipeline Blocked: Ensure your backend is running at ${baseUrl}.`);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = () => {
    // You can replace this with your actual API call for OTP verification
    if (otp === '123456') { 
      navigate('/profile'); 
    } else {
      alert('Invalid OTP sequence.');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto my-12 p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none transition-all duration-300">
      
      {isOtpView ? (
        <div className="space-y-6 text-center">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Verification</h2>
            <p className="text-xs font-medium text-slate-400 mt-1.5 tracking-wide">Enter the 6-digit code sent to your device</p>
          </div>
          <input 
            type="text" 
            maxLength="6" 
            value={otp} 
            onChange={(e) => setOtp(e.target.value)} 
            className="w-full bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white px-4 py-4 text-center text-lg tracking-[1em] rounded-xl border border-transparent focus:ring-2 focus:ring-amber-400/40 transition-all font-bold" 
            placeholder="000000" 
          />
          <button 
            onClick={handleVerifyOtp} 
            className="w-full h-11 bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-widest rounded-xl shadow-md hover:bg-amber-500 transition-all"
          >
            Verify & Continue
          </button>
        </div>
      ) : (
        <>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
              {isRegistering ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p className="text-xs font-medium text-slate-400 mt-1.5 tracking-wide">
              {isRegistering ? 'Register to access your account' : 'Sign in to access your secure panel'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegistering && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 pl-1">Username</label>
                <input 
                  type="text" 
                  name="username" 
                  placeholder="e.g., nexus_dev"
                  value={formData.username} 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white px-4 py-3 text-xs rounded-xl border border-transparent focus:ring-2 focus:ring-amber-400/40 transition-all font-medium"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 pl-1">Email Address</label>
              <input 
                type="email" 
                name="email" 
                placeholder="name@domain.com"
                value={formData.email} 
                onChange={handleChange} 
                required 
                className="w-full bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white px-4 py-3 text-xs rounded-xl border border-transparent focus:ring-2 focus:ring-amber-400/40 transition-all font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 pl-1">Password</label>
              <input 
                type="password" 
                name="password" 
                placeholder="••••••••"
                value={formData.password} 
                onChange={handleChange} 
                required 
                className="w-full bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white px-4 py-3 text-xs rounded-xl border border-transparent focus:ring-2 focus:ring-amber-400/40 transition-all font-medium"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full h-11 bg-slate-950 dark:bg-amber-400 text-white dark:text-slate-950 text-xs font-black uppercase tracking-widest rounded-xl shadow-md transition-all disabled:opacity-50 mt-2 flex items-center justify-center"
            >
              {loading ? 'Processing...' : (isRegistering ? 'Register' : 'Sign In')}
            </button>
          </form>

          <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800/60 text-center">
            <button 
              type="button"
              onClick={() => setIsRegistering(!isRegistering)} 
              className="text-[11px] font-bold text-amber-500 dark:text-amber-400 hover:text-amber-600 transition-colors uppercase tracking-wider"
            >
              {isRegistering ? 'Already registered? Sign In' : 'Need an account? Register'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
