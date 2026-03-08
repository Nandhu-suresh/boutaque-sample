import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/919447262075" // Client's number
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-8 right-8 z-[90] group"
    >
      <div className="relative">
        {/* Pulsing Effect */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-25"></div>
        
        {/* Main Button */}
        <div className="bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform duration-300 flex items-center gap-2">
          <MessageCircle size={24} fill="white" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap text-sm font-bold">
            Chat with Designer
          </span>
        </div>

        {/* Notification Badge */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[10px] text-white items-center justify-center font-bold">1</span>
        </span>
      </div>
    </a>
  );
};

export default WhatsAppButton;