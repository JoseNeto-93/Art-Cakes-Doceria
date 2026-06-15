import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

export default function ParticleBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const arr: Particle[] = [];
    const colors = ['#E8A0BF', '#FFF8F2', '#D4AF37', '#F8D7DA'];
    
    // Create moderate amount of subtle particles to preserve performance
    for (let i = 0; i < 22; i++) {
      arr.push({
        id: i,
        x: Math.random() * 100, // percentage units
        y: Math.random() * 100, // percentage units
        size: Math.random() * 4 + 2, // 2px to 6px
        delay: Math.random() * 8, // seconds
        duration: Math.random() * 15 + 15, // seconds (slow & ambient)
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    setParticles(arr);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full filter blur-[0.5px]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: Math.random() * 0.4 + 0.1,
          }}
          animate={{
            y: [-30, -250],
            x: [0, Math.sin(p.id) * 40],
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
