import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, MessageCircle, Heart, ChevronUp, Check, Copy, Instagram } from 'lucide-react';

export default function ContactFooter() {
  const [copiedPix, setCopiedPix] = useState(false);

  const handleCopyPix = () => {
    navigator.clipboard.writeText('15997019703');
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2000);
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contato" className="bg-brand-brown-soft text-brand-creme relative pt-24 pb-12 overflow-hidden">
      
      {/* Visual background lights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-pink-premium/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-pink-light/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Giant CTA Block */}
        <div className="text-center max-w-4xl mx-auto mb-20 lg:mb-28">
          <motion.p 
            className="font-sans text-xs uppercase tracking-[0.3em] text-brand-pink-premium font-semibold mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Faça Seu Pedido Exclusivo
          </motion.p>
          <motion.h2 
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 text-white leading-tight"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Seu próximo momento especial merece um doce perfeito
          </motion.h2>

          {/* Golden glow button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block"
          >
            <motion.a
              href="https://wa.me/5515997019703"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 bg-brand-pink-premium hover:bg-white text-brand-brown-soft hover:text-brand-brown-soft font-bold rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center space-x-3 text-base sm:text-lg uppercase tracking-widest cursor-pointer border border-brand-pink-premium hover:border-white shadow-brand-pink-premium/25"
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -10px rgba(232, 160, 191, 0.4)' }}
              whileTap={{ scale: 0.98 }}
            >
              <MessageCircle className="w-6 h-6 fill-brand-brown-soft text-brand-brown-soft" />
              <span>Solicitar Orçamento</span>
            </motion.a>
          </motion.div>

          <p className="font-sans text-xs sm:text-sm text-brand-creme/60 mt-4 font-light">
            Responderemos em poucos minutos com sugestões sob medida para seu dia.
          </p>
        </div>

        {/* Info Grid: address, contacts, hours, services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 border-t border-brand-creme/10 pt-16 mb-16">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex flex-col">
              <span className="font-serif text-3xl font-extrabold text-white tracking-wide">
                Art Cakes
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-pink-premium font-semibold">
                Doceria Artesanal • Itapetininga
              </span>
            </div>
            <p className="font-sans text-sm text-brand-creme/70 leading-relaxed font-light">
              Desde os pequenos mimos cotidianos até grandiosos projetos de festas e casamentos. Levamos mais sabor, beleza e encantamento à sua mesa.
            </p>
            
            {/* Quick copy key PIX */}
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-brand-pink-light/50 uppercase tracking-widest block">Chave PIX (Telefone)</span>
                <span className="font-mono text-sm text-white font-medium">(15) 99701-9703</span>
              </div>
              <button 
                onClick={handleCopyPix}
                className="p-2 bg-white/10 hover:bg-brand-pink-premium rounded-xl transition-all duration-200 cursor-pointer"
                title="Copiar Pix"
              >
                {copiedPix ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white" />}
              </button>
            </div>
          </div>

          {/* Col 2: Endereço (📍 location) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white flex items-center space-x-2.5">
              <MapPin className="w-5 h-5 text-brand-pink-premium" />
              <span>Onde Estamos</span>
            </h4>
            <div className="font-sans text-sm text-brand-creme/75 space-y-2 leading-relaxed font-light">
              <p className="font-semibold text-white">Ateliê Art Cakes</p>
              <p>📍 Rua Alceu Corrêa de Morães, 154</p>
              <p>Vila Macia</p>
              <p>Itapetininga - SP</p>
              <p>CEP: 18213-110</p>
            </div>
          </div>

          {/* Col 3: Contato & Horários */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white flex items-center space-x-2.5">
              <Clock className="w-5 h-5 text-brand-pink-premium" />
              <span>Canais e Horários</span>
            </h4>
            
            {/* Hours */}
            <div className="font-sans text-sm text-brand-creme/75 space-y-1.5 leading-normal font-light">
              <p className="font-semibold text-white">Horário de Funcionamento:</p>
              <p>Segunda a Sábado</p>
              <p>Das 09h às 18h</p>
            </div>

            {/* Channels */}
            <div className="pt-2 space-y-3">
              <a 
                href="tel:15997019703" 
                className="font-sans text-sm text-brand-creme/75 hover:text-brand-pink-premium flex items-center space-x-2 transition-colors duration-200"
              >
                <Phone className="w-4 h-4 text-brand-pink-premium" />
                <span>📞 (15) 99701-9703</span>
              </a>

              <a 
                href="https://www.instagram.com/artcakes.doceria/" 
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-sm text-brand-creme/75 hover:text-brand-pink-premium flex items-center space-x-2 transition-colors duration-200"
              >
                <Instagram className="w-4 h-4 text-brand-pink-premium" />
                <span>📸 @artcakes.doceria</span>
              </a>
            </div>
          </div>

          {/* Col 4: Serviços */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white">
              Nossos Serviços
            </h4>
            <ul className="font-sans text-sm text-brand-creme/75 space-y-3 font-light">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-pink-premium" />
                <span>🛍️ Compras na Loja</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-pink-premium" />
                <span>🎂 Retirada Agendada</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-pink-premium" />
                <span>🚗 Entrega em Domicílio</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-pink-premium" />
                <span>💍 Encomendas Casamentos</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright and back to top */}
        <div className="border-t border-brand-creme/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-creme/40 gap-4">
          <p className="flex items-center gap-1 leading-normal text-center sm:text-left">
            <span>&copy; {new Date().getFullYear()} Art Cakes Doceria local. Todos os direitos reservados.</span>
            <Heart className="w-3.5 h-3.5 fill-brand-pink-premium text-brand-pink-premium inline" />
            <span>Itapetininga - SP</span>
          </p>
          
          <button
            onClick={handleScrollTop}
            className="p-3 bg-white/5 hover:bg-brand-pink-premium text-white hover:text-brand-brown-soft border border-white/5 rounded-full transition-all duration-300 flex items-center justify-center cursor-pointer shadow-md"
            title="Voltar ao início"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
