import React from 'react';
import heroImg from '../assets/images/hero_cake_1781531919704.jpg';
import { motion } from 'motion/react';
import { Sparkles, MessageCircle, BookOpen, Menu, X, MapPin, Instagram } from 'lucide-react';

export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const titleWords = "Transformando Momentos em Doces Memórias".split(" ");

  const menuItems = [
    { label: 'Início', href: '#inicio' },
    { label: 'Nossa História', href: '#sobre' },
    { label: 'Nossos Doces', href: '#dashboard' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Avaliações', href: '#depoimentos' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <section id="inicio" className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden">
      {/* Background Image with warm glass-like gradient overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src={heroImg}
          alt="Art Cakes Doceria Premium Background"
          className="w-full h-full object-cover object-center scale-105"
          referrerPolicy="no-referrer"
          animate={{
            scale: [1.02, 1.07, 1.02],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        {/* Dark gold & velvet rose soft overlays */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-brown-soft/82 via-brand-brown-soft/50 to-brand-pink-premium/30" />
        <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
      </div>

      {/* Header element */}
      <header className="relative z-50 w-full px-6 lg:px-12 py-5 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo element */}
          <motion.a 
            href="#inicio" 
            className="flex flex-col select-none"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="font-serif text-2xl lg:text-3xl font-bold text-white tracking-wide hover:text-brand-pink-light transition-colors duration-300">
              Art Cakes
            </span>
            <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-brand-pink-premium font-semibold">
              Doceria Artesanal • Itapetininga
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 bg-white/10 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/20 shadow-lg">
            {menuItems.map((item, idx) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="font-sans text-xs uppercase tracking-widest font-medium text-white/90 hover:text-brand-pink-premium transition-all duration-300 relative py-1"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          {/* Location Badge + Contact Button (Desktop) */}
          <div className="hidden lg:flex items-center space-x-3">
            <motion.div 
              className="flex items-center space-x-1.5 text-xs text-white bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <MapPin className="w-3.5 h-3.5 text-brand-pink-premium" />
              <span>Itapetininga-SP</span>
            </motion.div>

            <motion.a
              href="https://www.instagram.com/artcakes.doceria/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-white/10 hover:bg-brand-pink-premium hover:text-brand-brown-soft text-white rounded-full border border-white/10 shadow-lg transition-all duration-300 flex items-center justify-center cursor-pointer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              title="Siga no Instagram"
            >
              <Instagram className="w-4 h-4" />
            </motion.a>
            
            <motion.a
              href="https://wa.me/5515997019703"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-brand-pink-premium hover:bg-brand-pink-premium/90 text-brand-brown-soft text-xs font-semibold tracking-wider uppercase rounded-full shadow-lg transition-all duration-300 flex items-center space-x-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <MessageCircle className="w-4 h-4 fill-brand-brown-soft text-brand-brown-soft" />
              <span> WhatsApp</span>
            </motion.a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white hover:text-brand-pink-premium transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <motion.div 
            className="absolute top-20 left-4 right-4 bg-brand-brown-soft/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl z-50 flex flex-col space-y-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-lg text-white hover:text-brand-pink-premium transition-colors py-2 border-b border-white/5 last:border-0"
              >
                {item.label}
              </a>
            ))}
            <div className="flex flex-col gap-2.5 pt-2">
              <a
                href="https://wa.me/5515997019703"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3 bg-brand-pink-premium text-brand-brown-soft rounded-xl font-bold flex items-center justify-center space-x-2 shadow-lg hover:bg-white transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5 fill-brand-brown-soft text-brand-brown-soft" />
                <span>Orçamento no WhatsApp</span>
              </a>

              <a
                href="https://www.instagram.com/artcakes.doceria/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3 bg-white/10 text-white rounded-xl font-bold flex items-center justify-center space-x-2 border border-white/20 hover:bg-white/20 transition-all duration-200"
              >
                <Instagram className="w-5 h-5" />
                <span>Siga-nos no Instagram</span>
              </a>
            </div>
          </motion.div>
        )}
      </header>

      {/* Main Content Info */}
      <div className="relative z-10 flex-grow flex flex-col justify-center px-6 lg:px-12 py-12 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl">
          
          {/* Subtle Accent Badge */}
          <motion.div 
            className="inline-flex items-center space-x-2 bg-brand-pink-premium/20 backdrop-blur-md rounded-full px-4 py-1.5 border border-brand-pink-premium/30 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles className="w-4 h-4 text-brand-pink-premium animate-pulse-slow" />
            <span className="font-sans text-[11px] font-bold text-white tracking-[0.2em] uppercase">
              Alta Confeitaria & Bolos Artísticos
            </span>
          </motion.div>

          {/* Headline - stagger animation for high premium aesthetic */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
            {titleWords.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-3 sm:mr-4"
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.1,
                  ease: [0.215, 0.61, 0.355, 1], // premium cubic bezier curve
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subtitle with premium fade-in */}
          <motion.p 
            className="font-sans text-base sm:text-lg lg:text-xl text-brand-creme/90 leading-relaxed mb-10 max-w-2xl font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.8 }}
          >
            Bolos, doces e sobremesas artesanais feitos com carinho para tornar cada celebração inesquecível. Experiência de requinte em Itapetininga-SP.
          </motion.p>

          {/* Elegant CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 sm:items-center"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1 }}
          >
            <a
              href="https://wa.me/5515997019703"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-brand-pink-premium hover:bg-white text-brand-brown-soft font-bold rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center space-x-2 text-sm uppercase tracking-widest cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-current text-brand-brown-soft" />
              <span>Fazer Pedido no WhatsApp</span>
            </a>

            <a
              href="#dashboard"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 font-bold rounded-full transition-all duration-300 flex items-center justify-center space-x-2 text-sm uppercase tracking-widest cursor-pointer"
            >
              <BookOpen className="w-5 h-5 text-white/90" />
              <span>Ver Cardápio</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Decorative footer slide info */}
      <div className="relative z-10 w-full px-6 lg:px-12 py-6 border-t border-white/10 backdrop-blur-sm bg-black/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light text-brand-creme/80">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-pink-premium animate-pulse" />
            <span>Encomendas abertas com exclusividade semanal</span>
          </div>
          <div className="flex items-center space-x-6">
            <span>✓ Atendimento Personalizado</span>
            <span>✓ Entrega em Itapetininga & Região</span>
          </div>
        </div>
      </div>
    </section>
  );
}
