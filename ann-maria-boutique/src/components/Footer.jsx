import React from 'react';
import { Instagram, MapPin, Phone, Mail, MessageCircle, ArrowRight, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  // Google Maps Search Link for the Boutique
  const mapLink = "https://www.google.com/maps/search/?api=1&query=Ann+Maria+Boutique,Near+Private+Bus+Stand,Kozhencherry,Kerala";

  return (
    <footer className="bg-[#1a1a1a] text-white pt-24 pb-10 border-t border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16 border-b border-gray-800 pb-16">
        
        {/* Column 1: Brand Identity */}
        <div className="md:col-span-1 space-y-6">
          <div>
            <h2 className="text-3xl font-serif font-bold tracking-wide text-white">ANN MARIA</h2>
            <span className="text-[10px] uppercase tracking-[0.4em] text-brand-gold block mt-1">Boutique</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed font-light">
            Crafting elegance in the heart of Kozhencherry. We specialize in bespoke bridal styling, Christian wedding gowns, and premium fabric sourcing.
          </p>
          <div className="flex space-x-5 pt-2">
            <a 
              href="https://wa.me/919447262075" 
              target="_blank" 
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all duration-300"
            >
              <MessageCircle size={18} />
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#E1306C] hover:text-white transition-all duration-300"
            >
              <Instagram size={18} />
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-all duration-300"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 text-brand-gold">Collection</h4>
          <ul className="space-y-4 text-sm text-gray-400 font-light">
            <li><Link to="/shop" className="hover:text-white hover:translate-x-1 transition-all inline-block">Christian Bridal</Link></li>
            <li><Link to="/shop" className="hover:text-white hover:translate-x-1 transition-all inline-block">Party Wear Gowns</Link></li>
            <li><Link to="/shop" className="hover:text-white hover:translate-x-1 transition-all inline-block">Designer Sarees</Link></li>
            <li><Link to="/custom-stitching" className="hover:text-white hover:translate-x-1 transition-all inline-block">Custom Stitching</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact & Location */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 text-brand-gold">Visit Our Studio</h4>
          <ul className="space-y-6 text-sm text-gray-400 font-light">
            <li className="flex items-start group cursor-pointer">
              <a href={mapLink} target="_blank" rel="noreferrer" className="flex items-start hover:text-white transition-colors">
                <MapPin size={18} className="mr-3 mt-1 text-brand-primary group-hover:animate-bounce" />
                <span>
                  Ann Maria Boutique,<br/>
                  Near Private Bus Stand,<br/>
                  Kozhencherry, Kerala
                </span>
              </a>
            </li>
            <li className="flex items-center group">
              <a href="tel:+919447262075" className="flex items-center hover:text-white transition-colors">
                <Phone size={18} className="mr-3 text-brand-primary" />
                <span>+91 94472 62075</span>
              </a>
            </li>
            <li className="flex items-center">
              <Mail size={18} className="mr-3 text-brand-primary" />
              <span>contact@annmaria.com</span>
            </li>
          </ul>
          
          {/* Map Button */}
          <a 
            href={mapLink}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center text-xs font-bold uppercase tracking-widest text-white border-b border-brand-primary pb-1 hover:text-brand-primary transition-colors"
          >
            Get Directions <ArrowRight size={14} className="ml-2" />
          </a>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 text-brand-gold">Stay Updated</h4>
          <p className="text-gray-400 text-xs mb-6 leading-relaxed">
            Be the first to know about our new bridal collections and seasonal offers.
          </p>
          <div className="flex flex-col space-y-3">
            <input 
              type="email" 
              placeholder="Your Email Address" 
              className="bg-gray-800/50 border border-gray-700 text-white text-sm px-4 py-3 w-full focus:outline-none focus:border-brand-primary transition-colors"
            />
            <button className="bg-brand-primary text-white px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-brand-dark transition-all duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      
      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600 text-[10px] uppercase tracking-wider">
        <p>&copy; {new Date().getFullYear()} Ann Maria Boutique. All rights reserved.</p>
        <p className="mt-2 md:mt-0">
          Designed by <span className="text-gray-400 font-bold">Aaroh Technologies</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;