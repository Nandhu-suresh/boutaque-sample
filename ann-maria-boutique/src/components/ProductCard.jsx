import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const isWishlisted = wishlist.some(item => item.id === product.id);

  const handleAddToCart = (e) => {
    e.preventDefault(); 
    addToCart(product);
  }

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
  }

  return (
    <div className="group relative bg-white">
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100">
        
        {/* SALE BADGE (New) */}
        {product.discount && (
          <span className="absolute top-0 left-0 z-20 bg-brand-primary text-white text-[10px] font-bold px-3 py-1.5 uppercase tracking-wider">
            -{product.discount}%
          </span>
        )}
        
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img 
            src={product.image} 
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
        </Link>

        {/* Futuristic Hover Actions */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 z-30">
          <button 
            onClick={handleWishlist}
            className={`p-3 rounded-full shadow-lg backdrop-blur-md transition-colors ${
              isWishlisted ? 'bg-white text-red-500' : 'bg-white/80 text-gray-600 hover:bg-brand-dark hover:text-white'
            }`}
          >
            <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        </div>

        <button 
          onClick={handleAddToCart}
          className="absolute inset-x-0 bottom-0 bg-white/90 backdrop-blur-md text-brand-dark py-4 text-xs font-bold uppercase tracking-widest translate-y-full group-hover:translate-y-0 transition-transform duration-300 border-t border-gray-100 hover:bg-brand-primary hover:text-white"
        >
          Add to Cart
        </button>
      </div>

      {/* Product Info */}
      <div className="mt-5 text-center px-2">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-md font-serif text-brand-dark hover:text-brand-primary transition-colors cursor-pointer truncate">
            {product.name}
          </h3>
        </Link>
        <div className="flex justify-center items-center gap-3 mt-1.5">
          {product.oldPrice && (
             <span className="text-xs text-gray-400 line-through">₹{product.oldPrice.toLocaleString()}</span>
          )}
          <span className="text-sm font-medium text-brand-dark">₹{product.price.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;