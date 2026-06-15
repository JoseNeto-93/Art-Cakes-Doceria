import React from 'react';
import gourmetTartsImg from '../assets/images/gourmet_tarts_1781531959848.jpg';
import { motion } from 'motion/react';
import { Heart, Sparkles, Star, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre" className="relative py-24 lg:py-32 overflow-hidden bg-brand-creme">
      
      {/* Decorative gradient glowing ambient circles */}
      <div className="absolute top-1/4 right-0 w-[450px] height-[450px] bg-brand-pink-light/35 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[350px] height-[350px] bg-brand-pink-premium/15 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Upper Title Section */}
        <div className="text-center mb-16 lg:mb-24">
          <motion.p 
            className="font-sans text-xs uppercase tracking-[0.25em] text-brand-pink-premium font-bold mb-3"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            A Essência do Nosso Saber Fazer
          </motion.p>
          <motion.h2 
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-brown-soft tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Arte, Sabor e Muita Dedicação
          </motion.h2>
          <motion.div 
            className="w-16 h-1 bg-brand-pink-premium mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
        </div>

        {/* Story Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Detail Column */}
          <div className="lg:col-span-7 space-y-8">
            <motion.h3 
              className="font-serif text-2xl sm:text-3xl text-brand-brown-soft font-semibold leading-relaxed"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              Criamos doces que alimentam a alma e celebram os seus momentos mais felizes.
            </motion.h3>

            <motion.div 
              className="space-y-6 text-brand-brown-soft/80 font-sans text-base leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <p>
                A <strong className="font-semibold text-brand-brown-soft">Art Cakes Doceria</strong> nasceu em Itapetininga com um propósito muito claro: resgatar a confeitaria de elite, unindo o cuidado artesanal e estéticas de tirar o fôlego. Cada projeto que sai de nossa cozinha traz consigo uma história viva de perfeição técnica e amor ao detalhe.
              </p>
              <p>
                Não acreditamos em receitas industriais. Desenvolvemos cada massa fresca e cada recheio de forma inteiramente personalizada, utilizando apenas ingredientes de altíssima gama, como chocolates belgas premium, manteigas puras de laticínio renomado e frutas frescas higienizadas no próprio dia.
              </p>
              <p className="italic font-serif text-brand-pink-premium font-medium text-lg">
                "Nossa missão é esculpir em açúcar as emoções que as palavras não dão conta de expressar."
              </p>
            </motion.div>

            {/* Micro value badges with hover effect */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { label: 'Ingredientes Puros', value: '100% Nobres' },
                { label: 'Histórias de Clientes', value: '+1.000 Sorrisos' },
                { label: 'Projetos sob Encomenda', value: 'Sob Medida' }
              ].map((value, idx) => (
                <motion.div 
                  key={idx}
                  className="bg-white p-4 rounded-xl border border-brand-pink-premium/15 shadow-sm text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(232, 160, 191, 0.15)' }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: idx * 0.1 }}
                >
                  <div className="font-serif text-brand-pink-premium font-bold text-lg sm:text-xl">{value.value}</div>
                  <div className="font-sans text-[10px] sm:text-xs text-brand-brown-soft/70 uppercase tracking-widest mt-1">{value.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Image Reveal Column */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            {/* Main picture framed beautifully */}
            <motion.div 
              className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[3/4] z-10 group"
              initial={{ opacity: 0, x: 50, rotate: 2 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, type: 'spring' }}
            >
              <motion.img 
                src={gourmetTartsImg}
                alt="Arte da Confeiteira Art Cakes"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-brown-soft/40 to-transparent pointer-events-none" />
              
              {/* Little Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-white/40 flex items-center space-x-3 shadow-lg">
                <div className="p-2.5 bg-brand-pink-premium rounded-xl text-white">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-brand-brown-soft font-bold text-sm">Prêmio Destaque Local</h4>
                  <p className="font-sans text-xs text-brand-brown-soft/70">Ateliê Favorito de Itapetininga</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative background paper texture elements or frame offsets */}
            <div className="absolute -top-6 -left-6 w-full h-full border border-brand-pink-premium/30 rounded-3xl pointer-events-none z-0 scale-95 translate-x-2 translate-y-2" />
            <motion.div 
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-pink-light/60 rounded-full filter blur-xl z-0"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.6, 0.9, 0.6],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
        </div>

        {/* Premium Highlights Block */}
        <div className="mt-20 lg:mt-28 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Heart className="w-8 h-8 text-brand-pink-premium" />,
              title: "Feito com Amor",
              desc: "A confeitaria para nós é uma arte de traduzir afeto e carinho através de receitas balanceadas e inesquecíveis."
            },
            {
              icon: <Sparkles className="w-8 h-8 text-brand-pink-premium" />,
              title: "Ingredientes Seletos",
              desc: "Utilizamos ovos caipiras frescos, cacau legítimo de cultivo sustentável e morangos selecionados um a um."
            },
            {
              icon: <Star className="w-8 h-8 text-brand-pink-premium" />,
              title: "Estética Refinada",
              desc: "Seu doce merece ser marcante. Confeccionamos coberturas aveludadas, decorações simétricas e detalhes minuciosos."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              className="p-8 rounded-2xl bg-white border border-brand-pink-premium/10 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              {/* Back subtle glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-pink-light/20 rounded-full filter blur-md transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500" />
              
              <div className="mb-4 inline-block p-3.5 bg-brand-creme rounded-xl group-hover:bg-brand-pink-premium group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              <h4 className="font-serif text-lg font-bold text-brand-brown-soft mb-2 group-hover:text-brand-pink-premium transition-colors">
                {item.title}
              </h4>
              <p className="font-sans text-sm text-brand-brown-soft/75 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
