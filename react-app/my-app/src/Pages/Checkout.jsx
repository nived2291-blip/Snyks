import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Verify
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState('');

  const navigate = useNavigate();

  // Mock Data
  const totalAmount = 2499;

  const handleFinalizeOrder = () => {
    if (otp === '123456') {
      alert('Order Placed Successfully!');
      navigate('/orders');
    } else {
      alert('Invalid OTP. Please try again.');
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 space-y-6 pb-24">
      {/* 1. Progress Header */}
      <div className="flex justify-between text-[9px] font-black uppercase text-slate-400 tracking-widest">
        <span className={step >= 1 ? 'text-amber-500' : ''}>1. Address</span>
        <span className={step >= 2 ? 'text-amber-500' : ''}>2. Payment</span>
        <span className={step >= 3 ? 'text-amber-500' : ''}>3. Verify</span>
      </div>

      {/* 2. Step Content */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm min-h-[300px]">
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in">
            <h2 className="text-xl font-black">Shipping Address</h2>
            <p className="text-xs text-slate-500">Deliver to your saved primary address.</p>
            <button onClick={() => setStep(2)} className="w-full bg-slate-950 text-white py-3 rounded-xl font-bold">Continue to Payment</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-in fade-in">
            <h2 className="text-xl font-black">Payment Method</h2>
            <div className="p-4 border rounded-2xl border-amber-400 bg-amber-50/50">UPI / Net Banking</div>
            <button onClick={() => setStep(3)} className="w-full bg-slate-950 text-white py-3 rounded-xl font-bold">Verify Order</button>
          </div>
        )}
      </div>

      {/* 3. Sticky Bottom Summary (Industry Standard) */}
      <div className="fixed bottom-0 left-0 w-full bg-white dark:bg-slate-900 p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between shadow-2xl">
        <div>
          <p className="text-[9px] font-bold text-slate-400 uppercase">Total Payable</p>
          <span className="text-lg font-black">₹{totalAmount}</span>
        </div>
        <button 
          onClick={() => step === 3 ? setShowOtpModal(true) : setStep(prev => prev + 1)}
          className="bg-amber-400 px-8 py-3 rounded-xl font-black uppercase text-xs"
        >
          {step === 3 ? 'Place Order' : 'Continue'}
        </button>
      </div>

      {/* 4. OTP Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 bg-slate-950/80 z-50 flex items-center justify-center p-6">
          <div className="bg-white p-6 rounded-3xl w-full max-w-sm text-center">
            <h3 className="font-black mb-2 uppercase">Enter OTP</h3>
            <input 
              type="text" 
              maxLength="6" 
              value={otp} 
              onChange={(e) => setOtp(e.target.value)}
              className="w-full p-4 bg-slate-100 rounded-xl text-center tracking-[1em] font-black mb-4"
            />
            <button onClick={handleFinalizeOrder} className="w-full bg-amber-400 py-3 rounded-xl font-black uppercase text-xs">Verify & Complete</button>
          </div>
        </div>
      )}
    </div>
  );
}
