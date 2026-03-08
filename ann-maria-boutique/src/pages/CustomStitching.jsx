import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Scissors, Ruler, CheckCircle, Calendar, MessageCircle } from 'lucide-react';

const CustomStitching = () => {
  // --- FORM AUTOMATION STATE ---
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.name || !formData.phone || !formData.service) {
      alert("Please fill in required fields (Name, Phone, Service).");
      return;
    }
    const phoneNumber = "919447262075"; 
    const message = `Hello Ann Maria Team,%0A%0AI would like to book a custom stitching consultation.%0A%0A*📋 Client Details:*%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A%0A*✨ Service Requested:* ${formData.service}%0A%0A*📅 Preferred Schedule:*%0A*Date:* ${formData.date || 'Not specified'}%0A*Time:* ${formData.time || 'Not specified'}%0A%0APlease confirm availability.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };
  // ---------------------------


  return (
    <div className="bg-white min-h-screen">
      
      {/* 1. HERO SECTION - UPDATED IMAGE */}
      <div className="relative h-[70vh] w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://t4.ftcdn.net/jpg/11/98/99/21/360_F_1198992135_Je7NXVOzPMHT6QFavhWJhtfenupcGpUV.jpg" 
            alt="Detailing bridal embroidery" 
            className="w-full h-full object-cover opacity-90"
          />
          {/* Enhanced gradient for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        
        <div className="relative z-10 text-left text-white max-w-4xl px-6 w-full">
          <motion.span 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xs md:text-sm tracking-[0.3em] uppercase block mb-4 text-brand-gold font-bold"
          >
            Kozhencherry's Finest Bespoke
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl font-serif mb-8 leading-tight"
          >
            Your Dream Outfit, <br/><span className="italic font-light text-brand-primary">Tailored to Perfection.</span>
          </motion.h1>
          <motion.button 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            onClick={() => document.getElementById('booking-form').scrollIntoView({ behavior: 'smooth' })}
            className="bg-brand-primary text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-brand-dark transition-all duration-300 shadow-lg"
          >
            Start Your Design Journey
          </motion.button>
        </div>
      </div>

      {/* 2. THE PROCESS */}
      <section className="py-20 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif text-brand-dark mb-4">The Bespoke Process</h2>
            <div className="w-16 h-1 bg-brand-primary mx-auto opacity-20"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: Calendar, title: "1. Consultation", desc: "Meet our designers to discuss your vision." },
              { icon: Ruler, title: "2. Measurement", desc: "Precise body measurements for a flawless fit." },
              { icon: Scissors, title: "3. Crafting", desc: "Hand-cut and stitched by master tailors." },
              { icon: CheckCircle, title: "4. Final Trial", desc: "A final fitting session to ensure perfection." }
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 rounded-sm border-b-2 border-transparent hover:border-brand-primary"
              >
                <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center mx-auto mb-4 text-brand-dark">
                  <step.icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR EXPERTISE - UPDATED IMAGE */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <span className="text-brand-primary text-xs uppercase tracking-[0.2em] font-bold">Specialization</span>
            <h2 className="text-4xl font-serif text-brand-dark leading-tight">
              Bridal Excellence & <br/> <span className="text-brand-primary italic">Intricate Detailing</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed font-light">
              We specialize in creating heirloom-quality pieces. From heavy Aari work bridal blouses that match your silk saree to elegant, flowing Christian wedding gowns.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 text-sm">
              {['Heavy Bridal Blouses', 'Christian Wedding Gowns', 'Lehenga Customization', 'Saree-to-Gown Conversions'].map(item => (
                <li key={item} className="flex items-center gap-3 text-brand-dark font-medium border-b border-gray-100 pb-2">
                  <CheckCircle size={16} className="text-brand-primary" /> {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="grid grid-cols-2 gap-6 h-[500px]">
             {/* UPDATED: Main Bridal Image */}
             <img 
               src="https://kshkin.com/wp-content/uploads/2022/09/35-7.jpg" 
               className="rounded-sm shadow-2xl object-cover h-full w-full transform translate-y-8" 
               alt="Bridal Silk Work" 
             />
             {/* Secondary Detail Image */}
             <img 
               src="https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=800&auto=format&fit=crop" 
               className="rounded-sm shadow-2xl object-cover h-full w-full transform -translate-y-8" 
               alt="Christian Wedding Gown Detail" 
             />
          </div>
        </div>
      </section>

      {/* 4. COMPACT BOOKING FORM */}
      <section id="booking-form" className="py-20 px-4 relative bg-[url('https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center bg-fixed">
        <div className="absolute inset-0 bg-brand-primary/90 mix-blend-multiply" />
        
        <div className="relative z-10 max-w-4xl mx-auto bg-white shadow-2xl rounded-sm overflow-hidden flex flex-col md:flex-row">
          
          {/* Form Side */}
          <div className="w-full p-8 md:p-10">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-serif text-brand-dark mb-2">Book Your Consultation</h2>
              <p className="text-gray-500 text-xs uppercase tracking-widest">Reserve a slot with our designer</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Row 1: Name & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" name="name" placeholder="Your Name *" required
                  value={formData.name} onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-200 p-3 text-sm text-brand-dark focus:border-brand-primary focus:bg-white outline-none rounded-sm" 
                />
                <input 
                  type="tel" name="phone" placeholder="Phone Number *" required
                  value={formData.phone} onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-200 p-3 text-sm text-brand-dark focus:border-brand-primary focus:bg-white outline-none rounded-sm" 
                />
              </div>
              
              {/* Row 2: Service & Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select 
                    name="service" required
                    value={formData.service} onChange={handleChange}
                    className="w-full bg-gray-50 border border-gray-200 p-3 text-sm text-brand-dark focus:border-brand-primary focus:bg-white outline-none rounded-sm"
                  >
                  <option value="">Select Service *</option>
                  <option value="Bridal Blouse">Bridal Blouse</option>
                  <option value="Wedding Gown">Wedding Gown</option>
                  <option value="Alteration">Alteration</option>
                  <option value="Consultation">New Design</option>
                </select>
                
                <div className="grid grid-cols-2 gap-2">
                  <input 
                    type="date" name="date"
                    value={formData.date} onChange={handleChange}
                    className="w-full bg-gray-50 border border-gray-200 p-3 text-sm text-gray-500 focus:border-brand-primary outline-none rounded-sm" 
                    />
                  <input 
                    type="time" name="time"
                    value={formData.time} onChange={handleChange}
                    className="w-full bg-gray-50 border border-gray-200 p-3 text-sm text-gray-500 focus:border-brand-primary outline-none rounded-sm" 
                    />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#25D366] hover:bg-[#1fad53] text-white py-4 font-bold uppercase tracking-widest transition-all duration-300 shadow-md flex justify-center items-center gap-2 text-xs mt-2 rounded-sm"
              >
                <MessageCircle size={18} /> Confirm via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
};

export default CustomStitching;