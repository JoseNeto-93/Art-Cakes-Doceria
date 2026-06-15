import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES, PRODUCTS } from '../data';
import { Product } from '../types';
import { Search, Eye, X, MessageCircle, Heart, Star, Sparkles } from 'lucide-react';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [activeLightboxProduct, setActiveLightboxProduct] = useState<Product | null>(null);

  // Filter products by selected category
  const filteredProducts = selectedCategory === 'todos' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  // Helper to handle WhatsApp pre-filled messages
  const getWhatsAppLink = (productName: string) => {
    const text = encodeURIComponent(`Olá, Art Cakes! Gostaria de solicitar um orçamento para o doce: ${productName}. Poderia me passar mais detalhes?`);
    return `https://wa.me/5515997019703?text=${text}`;
  };

  return (
    <section id="dashboard" className="py-24 lg:py-32 bg-white relative">
      
      {/* Absolute decorative top divider */}
      <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-brand-creme/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <motion.p 
              className="font-sans text-xs uppercase tracking-[0.25em] text-brand-pink-premium font-bold mb-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Nossa Vitrine Encantada
            </motion.p>
            <motion.h2 
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-brown-soft tracking-tight"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Explore Nossos Sabores Exclusivos
            </motion.h2>
          </div>
          
          <motion.p 
            className="font-sans text-sm text-brand-brown-soft/70 max-w-sm lg:text-right"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Selecione uma categoria abaixo para filtrar nossas criações artísticas e encomendar o seu doce perfeito para hoje.
          </motion.p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-start lg:justify-center gap-2.5 mb-14 overflow-x-auto pb-4 scrollbar-none">
          {CATEGORIES.map((cat, index) => {
            const isActive = selectedCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full font-sans text-xs tracking-wider uppercase font-semibold transition-all duration-300 focus:outline-none cursor-pointer whitespace-nowrap border ${
                  isActive 
                    ? 'bg-brand-pink-premium text-white border-brand-pink-premium shadow-lg shadow-brand-pink-premium/20 scale-102' 
                    : 'bg-brand-creme text-brand-brown-soft border-brand-pink-premium/10 hover:border-brand-pink-premium hover:bg-white'
                }`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                {cat.name}
              </motion.button>
            );
          })}
        </div>

        {/* Pinterest style Masonry Grid with Layout Animations */}
        <motion.div 
          layout 
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.5, type: 'spring', damping: 25 }}
                className="break-inside-avoid relative rounded-3xl overflow-hidden bg-brand-creme border border-brand-pink-premium/10 group shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
                onMouseEnter={() => setHoveredCard(product.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Product Image Area */}
                <div className="relative overflow-hidden cursor-pointer aspect-square sm:aspect-auto sm:h-72 w-full">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Top-Right Tag */}
                  {product.tag && (
                    <span className="absolute top-4 left-4 inline-flex items-center space-x-1 py-1 px-3 bg-white/80 backdrop-blur-md rounded-full border border-brand-pink-premium/20 shadow-sm text-[10px] font-bold text-brand-pink-premium uppercase tracking-[0.1em]">
                      <Sparkles className="w-2.5 h-2.5 animate-pulse" />
                      <span>{product.tag}</span>
                    </span>
                  )}

                  {/* Glassmorphism Inner Overlay showing upon hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-brown-soft/80 via-brand-brown-soft/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    
                    {/* View Button trigger */}
                    <div className="flex justify-center gap-3 mb-4 scale-90 group-hover:scale-100 transition-transform duration-300">
                      <button
                        onClick={() => setActiveLightboxProduct(product)}
                        className="p-3 bg-white hover:bg-brand-pink-premium rounded-full text-brand-brown-soft hover:text-white transition-all shadow-md flex items-center justify-center cursor-pointer"
                        title="Ver Detalhes"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      
                      <a
                        href={getWhatsAppLink(product.name)}
                        target="_blank"
                        rel="noopener"
                        className="p-3 bg-brand-pink-premium hover:bg-white rounded-full text-white hover:text-brand-brown-soft transition-all shadow-md flex items-center justify-center cursor-pointer"
                        title="Pedir no WhatsApp"
                      >
                        <MessageCircle className="w-5 h-5 fill-current" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Info Text Area */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-brand-pink-premium tracking-widest block mb-1">
                      {CATEGORIES.find(c => c.id === product.category)?.name || 'Especialidades'}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-brand-brown-soft leading-snug group-hover:text-brand-pink-premium transition-colors mb-2">
                      {product.name}
                    </h3>
                    <p className="font-sans text-xs text-brand-brown-soft/70 line-clamp-2 md:line-clamp-3 mb-4 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-brand-pink-premium/10 mt-auto">
                    <span className="font-sans text-xs text-brand-brown-soft/50 font-medium">
                      Orçamento
                    </span>
                    <span className="font-serif text-sm font-bold text-[#D4AF37] tracking-tight">
                      {product.priceEstimate || 'Sob Consulta'}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State Case */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-brand-creme rounded-3xl border border-brand-pink-premium/10">
            <p className="font-serif text-lg text-brand-brown-soft/70">Nenhum mimo encontrado nesta categoria no momento.</p>
            <button 
              onClick={() => setSelectedCategory('todos')}
              className="mt-4 text-brand-pink-premium hover:underline font-semibold"
            >
              Ver todos os doces
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal / Detail Card Dialog Drawer */}
      <AnimatePresence>
        {activeLightboxProduct && (
          <motion.div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Outer Click Dismiss */}
            <div 
              className="absolute inset-0 cursor-pointer" 
              onClick={() => setActiveLightboxProduct(null)} 
            />

            <motion.div 
              className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-brand-pink-premium/20 flex flex-col md:flex-row z-10"
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
            >
              {/* Close Button absolute inside cards */}
              <button
                onClick={() => setActiveLightboxProduct(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-black/40 hover:bg-brand-pink-premium text-white rounded-full transition-all duration-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Side: Product Image Hero */}
              <div className="md:w-1/2 relative min-h-[250px] md:min-h-full">
                <img
                  src={activeLightboxProduct.image}
                  alt={activeLightboxProduct.name}
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Right Side: Product Details info copy */}
              <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <span className="inline-block py-1 px-3 bg-brand-pink-light/60 rounded-full border border-brand-pink-premium/15 text-[10px] font-bold text-brand-pink-premium uppercase tracking-[0.1em] mb-3">
                    {activeLightboxProduct.tag || 'Exclusivo'}
                  </span>
                  
                  <h3 className="font-serif text-2xl font-bold text-brand-brown-soft leading-tight mb-2">
                    {activeLightboxProduct.name}
                  </h3>

                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="font-sans text-[11px] text-brand-brown-soft/60">Super avaliado</span>
                  </div>

                  <p className="font-sans text-xs sm:text-sm text-brand-brown-soft/75 leading-relaxed mb-6">
                    {activeLightboxProduct.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-brand-pink-premium/15">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-brand-brown-soft/50 uppercase tracking-widest block">Estimativa de Preço</span>
                      <span className="font-serif text-lg font-bold text-brand-brown-soft">{activeLightboxProduct.priceEstimate || 'Sob Consulta'}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-brand-brown-soft/50 uppercase tracking-widest block">Ateliê</span>
                      <span className="font-sans text-xs font-semibold text-brand-pink-premium">Itapetininga - SP</span>
                    </div>
                  </div>

                  {/* Primary Call to Action linking to WhatsApp */}
                  <a
                    href={getWhatsAppLink(activeLightboxProduct.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-brand-pink-premium hover:bg-brand-brown-soft text-white hover:text-brand-creme rounded-xl font-bold font-sans text-xs uppercase tracking-widest shadow-lg flex items-center justify-center space-x-2 transition-all duration-300"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Solicitar por WhatsApp</span>
                  </a>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
