import React from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom'; 
import { useShop } from '../context/ShopContext';

const CartDrawer = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, cartTotal } = useShop();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
          />
          
          {/* Drawer Panel */}
          <motion.div 
            initial={{ x: '100%' }} 
            animate={{ x: 0 }} 
            exit={{ x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-[70] w-full max-w-md bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-brand-cream">
              <h2 className="font-serif text-xl text-brand-dark">Your Selection ({cart.length})</h2>
              <button onClick={() => setIsCartOpen(false)} className="hover:rotate-90 transition-transform duration-300">
                <X size={20} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                  <ShoppingBag size={48} className="opacity-20" />
                  <p className="font-serif text-lg">Your shopping bag is empty.</p>
                  <button onClick={() => setIsCartOpen(false)} className="text-brand-primary text-sm underline">Continue Shopping</button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    {/* Product Image */}
                    <div className="relative w-20 h-24 bg-gray-100 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-serif text-brand-dark leading-tight pr-4">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                            <X size={16} />
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">Size: M</p>
                      </div>
                      
                      <div className="flex justify-between items-end">
                        <span className="text-xs text-gray-500">Qty: {item.quantity}</span>
                        <span className="text-sm font-medium text-brand-dark">₹{item.price.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Actions */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-brand-cream">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm uppercase tracking-widest text-gray-500">Subtotal</span>
                  <span className="text-xl font-serif font-bold text-brand-dark">₹{cartTotal.toLocaleString()}</span>
                </div>
                <p className="text-[10px] text-gray-400 mb-4 text-center">Shipping & taxes calculated at checkout</p>
                
                {/* CTA - Links to the new Cart Page first */}
                <Link 
                  to="/cart" 
                  onClick={() => setIsCartOpen(false)} 
                  className="block w-full bg-brand-primary text-white text-center py-4 text-sm uppercase tracking-widest hover:bg-brand-dark transition-colors shadow-lg"
                >
                  View Cart & Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;