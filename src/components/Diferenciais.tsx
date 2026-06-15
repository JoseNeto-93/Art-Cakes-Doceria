import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Truck, Palette, Clock, Award } from 'lucide-react';
import { DIFFERENTIALS } from '../data';

// Map icon string name to Lucide components
const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-8 h-8" />,
  Heart: <Heart className="w-8 h-8" />,
  Truck: <Truck className="w-8 h-8" />,
  Palette: <Palette className="w-8 h-8" />,
  Clock: <Clock className="w-8 h-8" />,
  Award: <Award className="w-8 h-8" />,
};

interface CardProps {
  title: string;
  description: string;
  iconName: string;
}

function Card3D({ title, description, iconName }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Mouse coords relative to card
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate rotation strength (max 12 deg)
    const multiplier = 12;
    const newRotateY = ((x / width) - 0.5) * multiplier;
    const newRotateX = ((y / height) - 0.5) * -multiplier;

    setRotateX(newRotateX);
    setRotateY(newRotateY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      animate={{
        rotateX: rotateX,
        rotateY: rotateY,
        scale: rotateX !== 0 ? 1.03 : 1,
      }}
      transition={{ type: 'spring', damping: 18, stiffness: 220 }}
      className="p-8 rounded-3xl bg-white border border-brand-pink-premium/15 shadow-md hover:shadow-xl transition-shadow duration-300 relative overflow-hidden group cursor-pointer"
    >
      {/* Glow highlight reflecting cursor move */}
      <div 
        className="absolute inset-0 bg-radial-gradient from-brand-pink-premium/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          transform: `translate(${rotateY * 4}px, ${rotateX * -4}px) scale(1.6)`,
        }}
      />

      <div className="mb-6 inline-flex p-3.5 bg-brand-pink-light/30 text-brand-pink-premium rounded-2.xl group-hover:bg-brand-pink-premium group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
        {iconMap[iconName] || <Sparkles className="w-8 h-8" />}
      </div>

      <h3 className="font-serif text-xl font-bold text-brand-brown-soft mb-3 group-hover:text-brand-pink-premium transition-colors">
        {title}
      </h3>

      <p className="font-sans text-sm text-brand-brown-soft/75 leading-relaxed">
        {description}
      </p>

      {/* Decorative tiny glass corner bar */}
      <div className="absolute bottom-0 right-0 w-8 h-8 bg-brand-pink-premium/5 group-hover:bg-brand-pink-premium/15 rounded-tl-full transition-colors" />
    </motion.div>
  );
}

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="py-24 lg:py-32 bg-brand-creme relative overflow-hidden">
      
      {/* Decorative abstract grids and circles */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-brand-pink-light/20 rounded-full filter blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-brand-pink-premium/10 rounded-full filter blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Title elements */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-24">
          <motion.p 
            className="font-sans text-xs uppercase tracking-[0.25em] text-brand-pink-premium font-bold mb-3 block"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Nossa Assinatura de Qualidade
          </motion.p>
          <motion.h2 
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-brown-soft tracking-tight"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Por Que Escolher a Art Cakes?
          </motion.h2>
          <motion.div 
            className="w-16 h-1 bg-brand-pink-premium mx-auto mt-4 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
        </div>

        {/* 3D Interactive Grid items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DIFFERENTIALS.map((diff, index) => (
            <motion.div
              key={diff.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card3D 
                title={diff.title} 
                description={diff.description} 
                iconName={diff.iconName} 
              />
            </motion.div>
          ))}
        </div>

        {/* Local Craft Commitment bottom badge */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-white/50 backdrop-blur-md px-6 py-4 rounded-2xl border border-brand-pink-premium/10 shadow-sm max-w-2xl mx-auto text-left">
            <span className="font-serif font-bold text-brand-pink-premium text-lg sm:text-xl">Itapetininga SP</span>
            <span className="hidden sm:inline text-brand-brown-soft/35">|</span>
            <p className="font-sans text-xs text-brand-brown-soft/80">
              Oferecemos atendimento com hora marcada para degustações de casamentos e debutantes. Agende conosco!
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
