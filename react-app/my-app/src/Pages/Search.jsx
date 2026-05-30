import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCart } from '../Context/CartContext.jsx';

const PRODUCTS = [
  { id: 1, name: 'Snyks Air Max Pulse - Active Running Shoes', rating: '4.3 ★ (2,451)', originalPrice: 199, price: 149, discount: '25% OFF', category: 'Running', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80', badge: 'Bestseller' },
  { id: 2, name: 'Snyks Retro OG Dunk Premium Sneakers', rating: '4.6 ★ (982)', originalPrice: 150, price: 125, discount: '16% OFF', category: 'Casual', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80', badge: 'Top Rated' },
  { id: 3, name: 'Snyks HyperCourt Elite Pro Basketball Shoes', rating: '4.1 ★ (320)', originalPrice: 240, price: 185, discount: '22% OFF', category: 'Basketball', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&auto=format&fit=crop&q=80', badge: 'New Launch' },
  { id: 4, name: 'Snyks Court Classic Lightweight Everyday Wear', rating: '4.4 ★ (1,105)', originalPrice: 120, price: 95, discount: '20% OFF', category: 'Casual', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&auto=format&fit=crop&q=80', badge: 'Great Price' },
  { id: 5, name: 'Snyks TrailMax All-Terrain Waterproof Shoes', rating: '4.5 ★ (412)', originalPrice: 180, price: 160, discount: '11% OFF', category: 'Running', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&auto=format&fit=crop&q=80', badge: 'Trending' },
  { id: 6, name: 'Snyks CyberVolt Sports Edition Performance', rating: '4.8 ★ (89)', originalPrice: 270, price: 220, discount: '18% OFF', category: 'Basketball', image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&auto=format&fit=crop&q=80', badge: 'Limited Stock' },
];

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { addToCart } = useCart();

  const searchResults = PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(query.toLowerCase()) ||
    product.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
        <h2 className="text-sm text-slate-500 font-medium">
          Showing results for: <span className="text-slate-900 font-bold text-base ml-1">"{query}"</span>
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">{searchResults.length} items found matching your criteria</p>
      </div>

      {searchResults.length === 0 ? (
        <div className="text-center bg-white border border-slate-200 rounded-lg py-16 space-y-3">
          <span className="text-4xl block">🔍</span>
          <p className="text-sm font-bold text-slate-800">No matches found</p>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">Double check your spelling or search for more general terms like "Running" or "Casual".</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {searchResults.map(product => (
            <div key={product.id} className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col justify-between p-3 relative group">
              {product.badge && (
                <span className="absolute top-2 left-2 bg-slate-900 text-white text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider z-10">
                  {product.badge}
                </span>
              )}
              <div className="bg-slate-50 h-40 p-4 flex items-center justify-center rounded-md">
                <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
              </div>
              <div className="mt-3">
                <h3 className="text-xs sm:text-sm font-medium text-slate-800 line-clamp-2">{product.name}</h3>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-base font-black text-slate-900">${product.price}</span>
                  <span className="text-xs text-slate-400 line-through">${product.originalPrice}</span>
                </div>
              </div>
              <button 
                onClick={() => addToCart(product)} 
                className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 text-xs font-bold py-2 rounded mt-3 transition-colors uppercase tracking-wider"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
