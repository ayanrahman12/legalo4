
import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface PremiumCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const PremiumCard: React.FC<PremiumCardProps> = ({ children, className = "", delay = 0 }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Motion values for tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  // Increased rotation for a more pronounced 3D effect
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["20deg", "-20deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-20deg", "20deg"]);

  // Dynamic glare effect that follows mouse
  const glareOpacity = useTransform(mouseXSpring, [-0.5, 0.5], [0.1, 0.3]);
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.23, 1, 0.32, 1] }}
      style={{
        rotateX,
        rotateY,
        perspective: "1200px",
        transformStyle: "preserve-3d",
      }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ 
        scale: 0.92, 
        rotateX: "5deg", 
        rotateY: "-5deg",
        transition: { duration: 0.1 } 
      }}
      className={`relative bg-white rounded-[64px] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 cursor-pointer overflow-hidden ${className}`}
    >
      {/* Dynamic Glare Overlay */}
      <motion.div 
        style={{
          background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.8) 0%, transparent 80%)`,
          opacity: glareOpacity,
          pointerEvents: 'none',
        }}
        className="absolute inset-0 z-10"
      />

      <div className="relative z-20 h-full w-full flex flex-col items-center justify-center text-center" style={{ transform: "translateZ(80px)", transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </motion.div>
  );
};
