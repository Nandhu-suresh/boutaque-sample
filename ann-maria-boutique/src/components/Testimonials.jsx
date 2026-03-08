import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: "Sarah Thomas",
    role: "Christian Bride",
    image: "https://images.unsplash.com/photo-1606103920295-9a091573f160?q=80&w=400&auto=format&fit=crop",
    text: "The custom gown Ann Maria designed for me was breathtaking. The fitting was perfect, and the lace detailing was exactly what I dreamed of."
  },
  {
    id: 2,
    name: "Dr. Anjali Menon",
    role: "Regular Customer",
    image: "https://images.unsplash.com/photo-1616786800720-6d45903c7344?q=80&w=400&auto=format&fit=crop",
    text: "I buy all my sarees from here. Their color combinations are unique, and the material quality is always top-notch. Highly recommended!"
  },
  {
    id: 3,
    name: "Elizabeth George",
    role: "Baptism Function",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    text: "Thank you for the urgent stitching! The baptism robe was ready in 2 days and looked angelic. Best boutique in Kozhencherry."
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 px-6 bg-white border-t border-gray-50">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <span className="text-brand-primary text-xs uppercase tracking-[0.2em] font-bold">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-serif text-brand-dark mt-3">Loved by Our Brides</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-brand-cream/30 p-8 rounded-sm hover:shadow-lg transition-shadow duration-300 relative group">
              <Quote size={40} className="text-brand-primary/10 absolute top-6 right-6 group-hover:text-brand-primary/20 transition-colors" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-brand-primary/20">
                  <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-brand-dark">{review.name}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">{review.role}</p>
                </div>
              </div>

              <div className="flex text-yellow-500 mb-4 gap-1">
                {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={14} fill="currentColor" />)}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed italic">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;