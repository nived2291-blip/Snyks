import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../Context/CartContext.jsx';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useCart();

  const product = products.find((p) => p.id === Number(id));
  const availableSizes = [7, 8, 9, 10, 11];
  const [selectedSize, setSelectedSize] = useState(9);

  if (!product) return <div className="p-8 text-center text-xs">Product not found.</div>;

  const handleAddToBag = () => {
    addToCart({ ...product, cartUniqueId: `${product.id}-${selectedSize}`, selectedSize });
    alert("Added to your bag!");
  };

  // NEW: Immediate Checkout Logic
  const handleBuyNow = () => {
    addToCart({ ...product, cartUniqueId: `${product.id}-${selectedSize}`, selectedSize });
    navigate('/checkout');
  };

  return (
    <div className="bg-white min-h-screen p-4 space-y-6">
      <button onClick={() => navigate(-1)} className="text-[10px] font-black uppercase text-slate-400">← Back</button>

      <div className="w-full h-72 flex items-center justify-center bg-slate-50 rounded-3xl overflow-hidden">
        <img src={product.image} alt={product.name} className="max-h-full w-auto object-contain" />
      </div>

      <div className="space-y-2">
        <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">{product.brand}</span>
        <h1 className="text-xl font-black text-slate-900">{product.name}</h1>
        <p className="text-2xl font-black text-slate-950">₹{product.price.toLocaleString('en-IN')}</p>
      </div>

      {/* Sizing */}
      <div className="space-y-2">
        <label className="text-[10px] font-black uppercase text-slate-400">Select Size</label>
        <div className="flex gap-2">
          {availableSizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`w-12 h-12 rounded-xl font-black text-sm border-2 ${
                selectedSize === size ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-100'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* DUAL ACTION BUTTONS */}
      <div className="grid grid-cols-2 gap-3">
        <button onClick={handleAddToBag} className="bg-slate-100 text-slate-900 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest">
          Add To Bag
        </button>
        <button onClick={handleBuyNow} className="bg-amber-400 text-slate-900 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest">
          Buy Now
        </button>
      </div>
    </div>
  );
}
