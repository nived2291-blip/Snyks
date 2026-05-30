import React from 'react';
import { useCart } from '../Context/CartContext.jsx';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useCart();

  return (
    <div className="pb-20">
      {wishlist.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl p-8 text-center text-slate-400 text-xs shadow-sm">
          Your wishlist is empty.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5">
          {wishlist.map(product => {
            const defaultCartKey = { ...product, cartUniqueId: `${product.id}-9-Standard`, selectedSize: 9, selectedColor: 'Standard' };
            return (
              <div key={product.id} className="bg-white border border-slate-100 rounded-2xl p-3 flex flex-col justify-between relative shadow-sm">
                
                {/* Remove Cross Button */}
                <button 
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-2.5 right-2.5 z-10 w-7 h-7 bg-white/90 backdrop-blur-sm shadow-sm rounded-full flex items-center justify-center text-slate-400 font-bold text-xs active:scale-95 transition-transform"
                >
                  ✕
                </button>

                <Link to={`/product/${product.id}`} className="block">
                  <div className="h-32 flex items-center justify-center bg-slate-50/70 rounded-xl">
                    <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                  </div>
                  <div className="mt-2 space-y-0.5">
                    <h3 className="text-[11px] font-semibold text-slate-700 line-clamp-1">{product.name}</h3>
                    <span className="text-sm font-black text-slate-900 block">${product.price}</span>
                  </div>
                </Link>
                
                <button 
                  onClick={() => {
                    addToCart(defaultCartKey);
                    alert("Moved to your bag!");
                  }}
                  className="w-full bg-slate-950 text-white text-[10px] font-bold py-2.5 rounded-xl mt-3.5 uppercase tracking-widest active:bg-slate-800 transition-colors"
                >
                  Move to Cart
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
