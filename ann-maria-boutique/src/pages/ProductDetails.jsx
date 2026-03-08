import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Star, ArrowLeft } from 'lucide-react';
import { useShop } from '../context/ShopContext';

// Mock Data (In real app, this comes from an API based on ID)
const products = [
  { id: 1, name: "The Royal White Gown", price: 45000, description: "Hand-embroidered lace imported from Italy, stitched to perfection for your big day.", images: ["https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=800"], sizes: ["S", "M", "L", "XL"] },
  { id: 2, name: "Burgundy Silk Saree", price: 22000, description: "Pure Kancheepuram silk with Zari borders, perfect for receptions.", images: ["https://images.unsplash.com/photo-1610189012906-47833d263944?q=80&w=800"], sizes: ["Free Size"] },
  // ... add other IDs to match StoreSection
];

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useShop();
  const [selectedSize, setSelectedSize] = useState('');
  
  // Find product by ID
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <div className="p-20 text-center">Product not found</div>;

  return (
    <div className="pt-24 pb-20 px-6 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumb */}
        <Link to="/" className="inline-flex items-center text-gray-500 hover:text-brand-primary mb-8 text-sm">
          <ArrowLeft size={16} className="mr-2" /> Back to Collection
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Left: Image Gallery */}
          <div className="bg-gray-100 h-[600px] overflow-hidden rounded-sm">
            <img 
              src={product.images[0]} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right: Details */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-serif text-brand-dark mb-4">{product.name}</h1>
            <div className="flex items-center space-x-2 mb-6">
              <div className="flex text-yellow-500">
                {[1,2,3,4,5].map(star => <Star key={star} size={14} fill="currentColor" />)}
              </div>
              <span className="text-xs text-gray-400">(24 Reviews)</span>
            </div>
            
            <p className="text-2xl font-light text-brand-primary mb-8">₹{product.price.toLocaleString()}</p>
            <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

            {/* Size Selector */}
            <div className="mb-8">
              <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Select Size</h3>
              <div className="flex gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 border flex items-center justify-center transition-all ${
                      selectedSize === size 
                        ? 'bg-brand-dark text-white border-brand-dark' 
                        : 'border-gray-200 text-gray-500 hover:border-brand-dark'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-brand-primary text-white py-4 uppercase tracking-widest hover:bg-brand-dark transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag size={18} /> Add to Cart
              </button>
            </div>
            
            <p className="mt-6 text-xs text-gray-400">
              * Custom stitching available. Select "Custom" size to book a measurement session.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;