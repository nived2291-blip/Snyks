import React, { useState } from 'react';
import { useCart } from '../Context/CartContext.jsx';
import { useAuth } from '../Context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { products, addProductToInventory, removeProductFromInventory, orders } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user || user.role !== 'admin') {
    return <div className="text-center py-12 font-bold text-red-500">Access Denied. Admins Only.</div>;
  }

  const [newProduct, setNewProduct] = useState({ name: '', price: '', originalPrice: '', category: 'Running', image: '', badge: '' });

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) {
      alert("Please provide a product name and price.");
      return;
    }

    addProductToInventory({
      id: Date.now(),
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      originalPrice: parseFloat(newProduct.originalPrice || newProduct.price),
      category: newProduct.category,
      image: newProduct.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
      badge: newProduct.badge,
      colors: ['Standard Black', 'Pure White']
    });

    setNewProduct({ name: '', price: '', originalPrice: '', category: 'Running', image: '', badge: '' });
    alert("New shoe added to live catalogue storefront successfully!");
  };

  const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="bg-slate-900 text-white p-6 rounded-lg flex justify-between items-center shadow-sm">
        <div>
          <h1 className="text-xl font-black text-amber-400">Snyks Command Centre</h1>
          <p className="text-xs text-slate-400">Welcome back, Head Administrator.</p>
        </div>
        <button onClick={() => navigate('/')} className="bg-amber-400 text-slate-900 text-xs font-bold px-4 py-2 rounded uppercase">
          View Storefront
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border p-4 rounded-lg shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Sales Revenue</p>
          <p className="text-2xl font-black text-slate-900 mt-1">${totalRevenue}</p>
        </div>
        <div className="bg-white border p-4 rounded-lg shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Orders Placed</p>
          <p className="text-2xl font-black text-slate-900 mt-1">{orders.length} Deliveries</p>
        </div>
        <div className="bg-white border p-4 rounded-lg shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Inventory Catalogue</p>
          <p className="text-2xl font-black text-slate-900 mt-1">{products.length} Models</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <form onSubmit={handleCreateProduct} className="bg-white border p-5 rounded-lg space-y-4 shadow-sm">
          <h2 className="text-sm font-black border-b pb-2 uppercase text-slate-400 tracking-wider">Launch New Product Listing</h2>
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Shoe Model Title</label>
            <input type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full border p-2 text-xs rounded" placeholder="Snyks Air Force Max V2" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Selling Price ($)</label>
              <input type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="w-full border p-2 text-xs rounded" placeholder="120" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Original Price ($)</label>
              <input type="number" value={newProduct.originalPrice} onChange={e => setNewProduct({...newProduct, originalPrice: e.target.value})} className="w-full border p-2 text-xs rounded" placeholder="150" />
            </div>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Category Segment</label>
            <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="w-full border p-2 text-xs rounded bg-white">
              <option value="Running">Running</option>
              <option value="Casual">Casual</option>
              <option value="Basketball">Basketball</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Image URL (Optional)</label>
            <input type="text" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} className="w-full border p-2 text-xs rounded" placeholder="https://..." />
          </div>
          <button type="submit" className="w-full bg-slate-900 text-white text-xs font-bold py-2.5 rounded uppercase">Publish Product</button>
        </form>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border rounded-lg p-4 shadow-sm">
            <h2 className="text-sm font-black border-b pb-2 uppercase text-slate-400 tracking-wider mb-3">Customer Order Queue</h2>
            {orders.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">No orders placed yet.</p>
            ) : (
              <div className="space-y-3 divide-y">
                {orders.map(order => (
                  <div key={order.id} className="text-xs pt-3 first:pt-0 space-y-1">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>Ref: {order.id} ({order.date})</span>
                      <span className="text-green-600">${order.amount}</span>
                    </div>
                    <p className="text-slate-600"><strong>Customer:</strong> {order.customerName} | Phone: {order.phone}</p>
                    <p className="text-slate-500"><strong>Address:</strong> {order.address}</p>
                    <p className="text-[11px] text-slate-400"><strong>Items:</strong> {order.items.join(', ')}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white border rounded-lg p-4 shadow-sm">
            <h2 className="text-sm font-black border-b pb-2 uppercase text-slate-400 tracking-wider mb-3">Live Stock Inventory Allocation</h2>
            <div className="max-h-60 overflow-y-auto space-y-2">
              {products.map(prod => (
                <div key={prod.id} className="flex justify-between items-center text-xs p-2 bg-slate-50 border rounded">
                  <span className="font-medium text-slate-800 truncate max-w-[280px]">{prod.name} (${prod.price})</span>
                  <button onClick={() => removeProductFromInventory(prod.id)} className="text-red-500 font-bold hover:underline px-2 py-1">
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
