import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface BackButtonProps {
  label?: string;
  className?: string;
  to?: string;
}

export default function BackButton({ label = "Retour", className = "", to }: BackButtonProps) {
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate(to || '/');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      onClick={handleClick}
      className={`group inline-flex items-center gap-2 text-white/50 hover:text-primary transition-all text-[10px] font-black uppercase tracking-[0.25em] mb-6 cursor-pointer relative z-[60] bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/30 rounded-full px-4 py-2 backdrop-blur-sm ${className}`}
    >
      <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform shrink-0" />
      <span>{label}</span>
    </motion.button>
  );
}
