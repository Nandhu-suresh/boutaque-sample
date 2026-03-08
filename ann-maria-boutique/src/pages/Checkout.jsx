import React from 'react';
import { useShop } from '../context/ShopContext';
import { ArrowRight, Lock } from 'lucide-react';

const Checkout = () => {
  const { cart, cartTotal } = useShop();

  return (
    <div className="pt-32 pb-20 px-6 bg-brand-cream min-h-screen">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Left: Form */}
        <div className="bg-white p-8 shadow-sm">
          <h2 className="font-serif text-2xl mb-6">Shipping Details</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="border p-3 w-full text-sm outline-none focus:border-brand-primary" />
              <input type="text" placeholder="Last Name" className="border p-3 w-full text-sm outline-none focus:border-brand-primary" />
            </div>
            <input type="email" placeholder="Email Address" className="border p-3 w-full text-sm outline-none focus:border-brand-primary" />
            <input type="text" placeholder="Address" className="border p-3 w-full text-sm outline-none focus:border-brand-primary" />
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="City" className="border p-3 w-full text-sm outline-none focus:border-brand-primary" />
              <input type="text" placeholder="Pincode" className="border p-3 w-full text-sm outline-none focus:border-brand-primary" />
            </div>
            <button type="button" className="w-full bg-brand-dark text-white py-4 mt-4 uppercase tracking-widest hover:bg-brand-primary transition-colors flex justify-center items-center gap-2">
              Pay ₹{cartTotal.toLocaleString()} <ArrowRight size={16} />
            </button>
            <p className="text-center text-xs text-gray-400 flex justify-center items-center gap-1 mt-2">
              <Lock size={12} /> Secure 256-bit SSL Encrypted Payment
            </p>
          </form>
        </div>

        {/* Right: Order Summary */}
        <div className="bg-white p-8 shadow-sm h-fit">
          <h2 className="font-serif text-2xl mb-6">Your Order</h2>
          <div className="space-y-4 mb-6 border-b border-gray-100 pb-6">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-16 bg-gray-100 overflow-hidden relative">
                    <img src={item.image} className="w-full h-full object-cover" />
                    <span className="absolute -top-1 -right-1 bg-brand-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-brand-dark">{item.name}</p>
                    <p className="text-xs text-gray-500">Size: M</p>
                  </div>
                </div>
                <p className="text-sm font-medium">₹{(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center text-lg font-bold font-serif">
            <span>Total</span>
            <span>₹{cartTotal.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;