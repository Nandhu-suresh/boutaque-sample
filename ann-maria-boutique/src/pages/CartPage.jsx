import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Trash2, ArrowRight, Truck, Tag } from 'lucide-react';

const CartPage = () => {
  const { cart, removeFromCart, cartTotal } = useShop();
  
  // Mock "You might also like" data
  const recommendations = [
    { id: 101, name: "Gold Plated Bangle", price: 1500, image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=400" },
    { id: 102, name: "Pearl Hair Pin", price: 450, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=400" },
  ];

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-brand-cream">
        <h2 className="text-3xl font-serif text-brand-dark mb-4">Your Cart is Empty</h2>
        <Link to="/shop" className="bg-brand-dark text-white px-8 py-3 text-sm uppercase tracking-widest hover:bg-brand-primary transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 bg-brand-cream min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-serif text-brand-dark mb-12 text-center">Shopping Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* LEFT: Cart Items & Inputs */}
          <div className="lg:col-span-2 space-y-8">
            {/* Cart Table */}
            <div className="bg-white p-8 rounded-sm shadow-sm">
              <div className="space-y-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-6 border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                    <div className="w-24 h-32 flex-shrink-0 bg-gray-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-serif text-lg text-brand-dark">{item.name}</h3>
                          <span className="font-medium">₹{(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">Size: M | Qty: {item.quantity}</p>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 self-start uppercase tracking-wider font-bold mt-2"
                      >
                        <Trash2 size={12} /> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Extras Section (Matches Screenshot 3) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Special Instructions */}
              <div className="bg-white p-6 rounded-sm shadow-sm">
                <label className="text-xs font-bold uppercase tracking-widest mb-3 block text-gray-500">Special Instructions</label>
                <textarea 
                  placeholder="Add a note for your order (e.g. Gift wrap, Delivery time)" 
                  className="w-full border border-gray-200 p-3 text-sm focus:outline-none focus:border-brand-primary h-32 resize-none"
                ></textarea>
              </div>

              {/* Coupon Code */}
              <div className="bg-white p-6 rounded-sm shadow-sm h-fit">
                <label className="text-xs font-bold uppercase tracking-widest mb-3 block text-gray-500">Have a Coupon?</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Coupon Code" 
                    className="flex-1 border border-gray-200 p-3 text-sm focus:outline-none focus:border-brand-primary"
                  />
                  <button className="bg-brand-dark text-white px-4 text-xs uppercase tracking-widest hover:bg-brand-primary transition-colors">Apply</button>
                </div>
              </div>
            </div>
            
            {/* Recommendations Cross-Sell */}
            <div className="mt-12">
               <h3 className="text-xl font-serif mb-6">You might also like</h3>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {recommendations.map(rec => (
                   <div key={rec.id} className="bg-white p-3 shadow-sm group cursor-pointer">
                     <div className="h-40 overflow-hidden mb-3">
                       <img src={rec.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                     </div>
                     <p className="text-sm font-serif truncate">{rec.name}</p>
                     <p className="text-xs text-gray-500">₹{rec.price}</p>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* RIGHT: Summary & Shipping */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 shadow-sm sticky top-24">
              <h2 className="font-serif text-xl border-b border-gray-100 pb-4 mb-6">Order Summary</h2>
              
              {/* Shipping Estimator */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4 text-brand-primary">
                  <Truck size={18} />
                  <span className="text-xs font-bold uppercase tracking-widest">Get Shipping Estimates</span>
                </div>
                <div className="space-y-3">
                   <select className="w-full border border-gray-200 p-2.5 text-sm bg-transparent">
                     <option>India</option>
                     <option>United States</option>
                     <option>United Kingdom</option>
                   </select>
                   <div className="grid grid-cols-2 gap-3">
                     <select className="w-full border border-gray-200 p-2.5 text-sm bg-transparent">
                       <option>Kerala</option>
                       <option>Tamil Nadu</option>
                     </select>
                     <input type="text" placeholder="Zip Code" className="w-full border border-gray-200 p-2.5 text-sm" />
                   </div>
                   <button className="w-full bg-gray-100 text-brand-dark py-2 text-xs uppercase font-bold tracking-widest hover:bg-gray-200">Calculate Shipping</button>
                </div>
              </div>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">₹{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Savings</span>
                  <span>- ₹0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-xs text-gray-400">Calculated at checkout</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-6 mb-6">
                <div className="flex justify-between items-center text-xl font-serif font-bold">
                  <span>Total</span>
                  <span>₹{cartTotal.toLocaleString()}</span>
                </div>
                <p className="text-[10px] text-gray-400 mt-2 text-right">Tax included</p>
              </div>

              <Link to="/checkout" className="block w-full bg-brand-primary text-white text-center py-4 text-sm uppercase tracking-widest hover:bg-brand-dark transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                Proceed to Checkout
              </Link>
              
              <Link to="/shop" className="block w-full text-center py-4 text-xs uppercase tracking-widest text-gray-500 hover:text-brand-dark mt-2">
                Continue Shopping
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CartPage;