import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle } from 'lucide-react';

export default function Depoimentos() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left shift, 1 for right shift

  // Auto scroll testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  // Pre-configured pastel colors for avatar circles
  const colors = ['bg-pink-100 text-brand-pink-premium', 'bg-amber-100 text-[#D4AF37]', 'bg-rose-100 text-rose-400', 'bg-orange-100 text-brand-brown-soft'];

  return (
    <section id="depoimentos" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      
      {/* Absolute decorative top divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-brand-pink-premium/15" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Upper Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <motion.p 
            className="font-sans text-xs uppercase tracking-[0.25em] text-brand-pink-premium font-bold mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Vozes de Quem Já Se Adoçou
          </motion.p>
          <motion.h2 
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-brown-soft tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            O Carinho de Nossos Clientes
          </motion.h2>
          <motion.div 
            className="w-16 h-1 bg-brand-pink-premium mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
        </div>

        {/* Unified rating overview card similar to premium Google widgets */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column rating overview badge */}
          <motion.div 
            className="lg:col-span-4 p-8 rounded-3xl bg-brand-creme border border-brand-pink-premium/15 shadow-md text-center max-w-md mx-auto w-full relative group"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full filter blur-xl" />
            
            <span className="font-sans text-[11px] font-bold text-brand-brown-soft/40 uppercase tracking-widest block mb-4">
              Avaliações Oficiais
            </span>

            {/* Google Icon Label */}
            <div className="flex items-center justify-center space-x-2 mb-1">
              <span className="font-sans text-[#4285F4] font-bold text-xl">G</span>
              <span className="font-sans text-[#EA4335] font-bold text-xl">o</span>
              <span className="font-sans text-[#FBBC05] font-bold text-xl">o</span>
              <span className="font-sans text-[#4285F4] font-bold text-xl">g</span>
              <span className="font-sans text-[#34A853] font-bold text-xl">l</span>
              <span className="font-sans text-[#EA4335] font-bold text-xl">e</span>
              <span className="font-sans text-brand-brown-soft/60 text-xs tracking-wider uppercase ml-1">Reviews</span>
            </div>

            {/* Rating Stars */}
            <div className="flex items-center justify-center space-x-1.5 text-yellow-400 my-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current transition-transform duration-300 group-hover:scale-110" />
              ))}
            </div>

            <div className="font-serif text-5xl sm:text-6xl font-bold text-brand-brown-soft tracking-tight my-2">
              4.7
            </div>

            <p className="font-sans text-xs text-brand-brown-soft/70">
              Excelente • Baseado em <strong className="font-bold text-brand-pink-premium">175 recomendações</strong> reais de clientes de Itapetininga e região.
            </p>

            <div className="flex items-center justify-center space-x-1.5 mt-5 pt-4 border-t border-brand-pink-premium/10 text-[10px] text-brand-brown-soft/50 font-bold uppercase tracking-wider">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 fill-emerald-100" />
              <span>Avaliações Verificadas</span>
            </div>
          </motion.div>

          {/* Right Column: Sliding Carousel Card  */}
          <div className="lg:col-span-8 flex flex-col justify-center min-h-[350px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: direction * 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -50 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="bg-white p-8 sm:p-12 rounded-3xl border border-brand-pink-premium/10 shadow-lg relative flex flex-col justify-between"
              >
                
                {/* Decorative Quote Icon */}
                <span className="absolute top-6 right-8 text-brand-pink-premium/15">
                  <Quote className="w-16 h-16 transform rotate-180" />
                </span>

                <div className="space-y-6">
                  {/* Rating indicator */}
                  <div className="flex text-yellow-400">
                    {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  {/* Testimonial body */}
                  <blockquote className="font-serif text-lg sm:text-xl md:text-2xl text-brand-brown-soft font-medium leading-relaxed italic content-center">
                    "{TESTIMONIALS[currentIndex].text}"
                  </blockquote>
                </div>

                {/* Testimonial Author profile info */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-brand-pink-premium/10">
                  <div className="flex items-center space-x-4">
                    {/* Avatar initial circle */}
                    <div className={`w-12 h-12 rounded-full font-serif font-bold flex items-center justify-center shadow-inner ${colors[currentIndex % colors.length]}`}>
                      {TESTIMONIALS[currentIndex].name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-base text-brand-brown-soft">
                        {TESTIMONIALS[currentIndex].name}
                      </h4>
                      <p className="font-sans text-[11px] text-brand-brown-soft/50 uppercase tracking-widest font-semibold flex items-center space-x-2">
                        <span>Cliente Local</span>
                        <span>•</span>
                        <span className="text-brand-pink-premium">{TESTIMONIALS[currentIndex].platform}</span>
                      </p>
                    </div>
                  </div>

                  <span className="font-sans text-xs text-brand-brown-soft/40 hidden sm:inline-block">
                    {TESTIMONIALS[currentIndex].date}
                  </span>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Manual navigation arrows */}
            <div className="flex items-center justify-between mt-6 px-2">
              <div className="flex items-center space-x-2">
                {TESTIMONIALS.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setDirection(index > currentIndex ? 1 : -1);
                      setCurrentIndex(index);
                    }}
                    className={`h-2.5 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-8 bg-brand-pink-premium' : 'w-2.5 bg-brand-pink-premium/30 hover:bg-brand-pink-premium/60'}`}
                  />
                ))}
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={handlePrev}
                  className="p-3 bg-brand-creme hover:bg-brand-pink-premium rounded-full text-brand-brown-soft hover:text-white border border-brand-pink-premium/10 shadow-sm transition-all cursor-pointer"
                  title="Anterior"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-3 bg-brand-creme hover:bg-brand-pink-premium rounded-full text-brand-brown-soft hover:text-white border border-brand-pink-premium/10 shadow-sm transition-all cursor-pointer"
                  title="Próximo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
