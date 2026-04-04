import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, MapPin, GlassWater, Music, Users } from "lucide-react";
import { Button } from "./ui/button";
import { Marquee } from "./ui/marquee";
import { Event } from '../types';

const stats = [
  { icon: MapPin, label: "PRÉSENCE À MONTRÉAL", value: "100%" },
  { icon: GlassWater, label: "EXPÉRIENCES VIP", value: "5k+" },
  { icon: Users, label: "COMMUNAUTÉ", value: "2k+" },
];

function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2026-08-07T00:00:00-04:00').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label, accent = false }: { value: number; label: string; accent?: boolean }) => (
    <div className="flex flex-col items-center">
      <span className={`text-3xl md:text-4xl font-black leading-none ${accent ? 'text-primary' : 'text-white'}`}>
        {value.toString().padStart(2, '0')}
      </span>
      <span className="text-[9px] uppercase tracking-[0.2em] text-white/40 mt-1 font-bold">
        {label}
      </span>
    </div>
  );

  const Separator = () => (
    <span className="text-xl md:text-3xl font-light text-white/20 self-start mt-1">:</span>
  );

  return (
    <div className="flex flex-col items-center gap-6 w-full px-4">
      <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-white/40 text-center">
        THE OFFICIAL IVORY COAST INDEPENDENCE DAY
      </span>
      <div className="flex items-center justify-center gap-3 md:gap-8 w-full max-w-lg bg-white/[0.03] backdrop-blur-sm p-8 rounded-3xl border border-white/5 mx-auto">
        <TimeUnit value={timeLeft.days} label="Days" accent />
        <Separator />
        <TimeUnit value={timeLeft.hours} label="Hours" />
        <Separator />
        <TimeUnit value={timeLeft.minutes} label="Min" />
        <Separator />
        <TimeUnit value={timeLeft.seconds} label="Sec" />
      </div>
    </div>
  );
}

function StatsMarquee() {
  return (
    <Marquee
      className="border-white/5 border-y bg-black/40 py-4 backdrop-blur-sm [--duration:40s] [--gap:4rem]"
      pauseOnHover
      repeat={4}
    >
      {stats.map((stat, i) => (
        <div
          className="flex items-center gap-4 whitespace-nowrap"
          key={i}
        >
          {stat.value && (
            <span className="font-black text-white text-lg tracking-tight">
              {stat.value}
            </span>
          )}
          <span className="font-bold text-xs text-white/40 uppercase tracking-[0.3em]">
            {stat.label}
          </span>
          <stat.icon className="w-4 h-4 text-white/20" />
        </div>
      ))}
    </Marquee>
  );
}

export default function Hero({ event, backgroundImage }: { event?: Event; backgroundImage?: string }) {
  if (!event && !backgroundImage) return null;

  const bgImage = backgroundImage || event?.image_url;

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden text-center pt-32 pb-20">
      <div
        className="absolute inset-0 bg-center bg-cover scale-100 animate-slow-zoom"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-black/30" />
      </div>

      <div className="relative z-10 w-full max-w-6xl px-6 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-12 w-full flex flex-col items-center"
        >
          <div className="w-full">
            <h1 className="font-display font-black text-4xl text-white leading-[1.05] tracking-[0.05em] sm:text-7xl lg:text-9xl uppercase">
              L'Ivoire <span className="text-primary">unit</span>,
              <br />
              <span className="text-white opacity-80 text-[0.8em] tracking-[0.02em]">la musique rassemble</span>
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-3xl">
            <Button 
              asChild
              className="w-full sm:w-auto rounded-full bg-white text-black hover:bg-primary hover:text-white h-16 px-12 font-black text-sm tracking-widest transition-all duration-300"
            >
              <a href="https://www.tixtree.com/o/ivoireproduction" target="_blank" rel="noopener noreferrer">
                RÉSERVER MON BILLET ➔
              </a>
            </Button>
            
            <Button 
              asChild
              variant="outline"
              className="w-full sm:w-auto rounded-full border-white/10 bg-white/5 hover:bg-white/10 text-white h-16 px-12 font-black text-sm tracking-widest transition-all duration-300 backdrop-blur-md"
            >
              <a href="/vip">
                RÉSERVER MA TABLE VIP
              </a>
            </Button>
            
            <Button 
              asChild
              variant="outline"
              className="w-full sm:w-auto rounded-full border-white/10 bg-white/5 hover:bg-white/10 text-white h-16 px-12 font-black text-sm tracking-widest transition-all duration-300 backdrop-blur-md"
            >
              <a href="/gallery">
                GALERIE
              </a>
            </Button>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-full"
          >
            <Countdown />
          </motion.div>

          <div className="w-full pt-12">
            <StatsMarquee />
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 right-10 flex flex-col items-center gap-4 hidden md:flex"
      >
        <div className="w-px h-16 bg-gradient-to-b from-white/20 to-transparent" />
      </motion.div>
    </section>
  );
}
