import React from 'react';
import { useCart } from '../Context/CartContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, updateQty, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  return (
    <div className="p-4 pb-24 space-y-4">
      <h2 className="text-xl font-black text-slate-900">Your Bag</h2>
      
      {cart.length === 0 ? (
        <p className="text-xs text-slate-400">Your bag is empty.</p>
      ) : (
        cart.map((item) => (
          <div key={item.cartUniqueId} className="bg-white p-3 rounded-2xl border border-slate-100 flex gap-4">
            <img src={item.image} className="w-20 h-20 object-contain bg-slate-50 rounded-xl" />
            <div className="flex-1 space-y-1">
              <h3 className="text-xs font-bold">{item.name}</h3>
              <p className="text-sm font-black">₹{item.price.toLocaleString('en-IN')}</p>
              
              <div className="flex items-center gap-3 pt-2">
                {/* Quantity Controls */}
                <button onClick={() => updateQty(item.cartUniqueId, -1)} className="px-2 bg-slate-100 rounded">-</button>
                <span className="text-xs font-bold">{item.qty}</span>
                <button onClick={() => updateQty(item.cartUniqueId, 1)} className="px-2 bg-slate-100 rounded">+</button>
                
                {/* REMOVE BUTTON - This now triggers the delete logic */}
                <button 
                  onClick={() => removeFromCart(item.cartUniqueId)} 
                  className="ml-auto text-[10px] text-red-500 font-bold underline"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))
      )}
      
      {cart.length > 0 && (
        <div className="mt-6 pt-4 border-t">
          <p className="text-lg font-black">Total: ₹{cartTotal.toLocaleString('en-IN')}</p>
          <button onClick={() => navigate('/checkout')} className="w-full mt-4 bg-amber-400 py-3 rounded-xl font-black uppercase text-xs">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
