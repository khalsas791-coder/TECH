import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import logo from '../assets/images/logo.png';
import { Calendar, MapPin, ArrowDown } from 'lucide-react';
import { useAdminData } from '../hooks/useAdminData';
import AdminEditableImage from './AdminEditableImage';

gsap.registerPlugin(ScrollTrigger);

// Countdown to April 15, 2026
const useCountdown = () => {
  const targetDate = new Date('2026-04-15T09:00:00');
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const diff = targetDate - now;
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return timeLeft;
};

const CountdownUnit = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <div className="relative w-16 h-16 sm:w-20 sm:h-20 glass-morphism rounded-2xl border border-white/10 flex items-center justify-center mb-2 overflow-hidden group hover:border-primary/40 transition-all duration-300">
      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="text-2xl sm:text-3xl font-black text-white tabular-nums relative z-10">
        {String(value).padStart(2, '0')}
      </span>
    </div>
    <span className="text-[9px] sm:text-[10px] text-gray-600 uppercase font-black tracking-[0.2em]">{label}</span>
  </div>
);

const Hero = ({ setStep, isAdmin }) => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const countdown = useCountdown();

  useEffect(() => {
    const letters = textRef.current?.querySelectorAll('.letter');
    if (!letters?.length) return;
    
    const ctx = gsap.context(() => {
      gsap.fromTo(letters, 
        { opacity: 0, y: 50, rotateX: -90 },
        { 
          opacity: 1, y: 0, rotateX: 0,
          stagger: 0.03, 
          duration: 0.8, 
          ease: "back.out(1.5)",
          delay: 0.3
        }
      );

      gsap.to('.hero-glow', {
        scale: 1.4,
        opacity: 0.6,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to('.hero-glow-2', {
        scale: 1.6,
        opacity: 0.3,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1
      });

      gsap.to('.hero-content', {
        y: -80,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      gsap.to('.logo-container', {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      });

      // Fade in sub-elements
      gsap.fromTo(['.hero-meta', '.hero-desc', '.hero-cta', '.hero-countdown'],
        { opacity: 0, y: 30 },
        { 
          opacity: 1, y: 0, 
          stagger: 0.15, 
          duration: 0.8, 
          ease: "power3.out",
          delay: 0.8
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const [content, updateContent] = useAdminData('hero', {
    headline: "INNOVATE. CREATE. DOMINATE.",
    desc: "Unleash your potential at the intersection of technology and creativity. 8 events. 1 campus. Infinite possibilities.",
    date: "April 15, 2026",
    location: "GNDEC Campus, Ludhiana",
    status: "⚡ Registrations Open",
    logoUrl: ""
  }, isAdmin);

  return (
    <section 
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary/15 blur-[160px] rounded-full hero-glow z-0 pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-secondary/10 blur-[120px] rounded-full hero-glow-2 z-0 pointer-events-none" />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="container mx-auto text-center z-10 hero-content">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 mb-6 relative group logo-container">
             <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full scale-125 animate-pulse" />
              <div className="relative w-full h-full rounded-full overflow-hidden shadow-[0_0_40px_rgba(59,130,246,0.4)] border-2 border-primary/30 group/logo">
                <AdminEditableImage
                  src={content.logoUrl || logo}
                  alt="College Logo"
                  className="w-full h-full rounded-full"
                  isAdmin={isAdmin}
                  onUpload={(url) => updateContent('logoUrl', url)}
                  uploadPath="hero/logo.png"
                />
             </div>
          </div>

          {/* Badges */}
          <div className="hero-meta flex flex-wrap justify-center gap-3 opacity-0">
            <div className="flex items-center gap-2 px-4 py-2 glass-morphism rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-400">
              <Calendar className="w-3 h-3 text-primary" />
              <span contentEditable={isAdmin} suppressContentEditableWarning onBlur={(e) => updateContent('date', e.target.innerText)} className={isAdmin ? 'outline-none border-b border-dashed border-white/30' : ''}>
                {content.date}
              </span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 glass-morphism rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-400">
              <MapPin className="w-3 h-3 text-secondary" />
              <span contentEditable={isAdmin} suppressContentEditableWarning onBlur={(e) => updateContent('location', e.target.innerText)} className={isAdmin ? 'outline-none border-b border-dashed border-white/30' : ''}>
                {content.location}
              </span>
            </div>
            <div className="px-4 py-2 bg-primary/20 border border-primary/30 rounded-full text-[10px] font-black uppercase tracking-widest text-primary">
              <span contentEditable={isAdmin} suppressContentEditableWarning onBlur={(e) => updateContent('status', e.target.innerText)} className={isAdmin ? 'outline-none border-b border-dashed border-primary/30' : ''}>
                {content.status}
              </span>
            </div>
          </div>
        </div>
        
        {/* Headline */}
        {isAdmin ? (
          <h1 
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => updateContent('headline', e.target.innerText)}
            className="text-4xl md:text-6xl lg:text-[5.5rem] font-black mb-8 leading-[1.05] tracking-tighter text-white px-4 outline-none border border-dashed border-white/20 hover:border-primary/50 rounded-xl"
          >
            {content.headline}
          </h1>
        ) : (
          <h1 
            ref={textRef}
            className="text-4xl md:text-6xl lg:text-[5.5rem] font-black mb-8 leading-[1.05] tracking-tighter text-white flex flex-wrap justify-center items-center gap-x-4 gap-y-2 px-4 perspective-1000"
            style={{ perspective: '1000px' }}
          >
            {content.headline.split(" ").map((word, i) => (
              <span key={i} className="inline-flex items-center">
                {word.split("").map((char, j) => (
                  <span 
                    key={j} 
                    className={`letter inline-block opacity-0 ${char === '.' ? 'text-primary' : ''}`}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h1>
        )}

        <p 
          className={`hero-desc max-w-2xl mx-auto text-base md:text-lg text-gray-400 font-light mb-10 tracking-wide leading-relaxed ${isAdmin ? 'opacity-100 outline-none border border-dashed border-white/20 p-2 rounded hover:border-primary/50' : 'opacity-0'}`}
          contentEditable={isAdmin}
          suppressContentEditableWarning
          onBlur={(e) => updateContent('desc', e.target.innerText)}
        >
          {content.desc}
        </p>

        {/* CTA Buttons */}
        <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center items-center mb-14 opacity-0">
          <motion.button 
            onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group relative px-10 py-4 bg-primary text-white font-bold tracking-widest uppercase rounded-full overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.3)] border border-primary"
          >
            <span className="relative z-10">Explore Events</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
          
          <motion.button 
            onClick={() => setStep(3)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 bg-white/5 border border-white/15 text-white font-bold tracking-widest uppercase rounded-full hover:bg-white/10 hover:border-white/30 transition-all duration-300 backdrop-blur-sm"
          >
            Register Now →
          </motion.button>
        </div>

        {/* Countdown Timer */}
        <div className="hero-countdown opacity-0">
          <p className="text-[10px] text-gray-600 uppercase tracking-[0.3em] font-black mb-5">
            ⏳ Countdown to TechFest 2026
          </p>
          <div className="flex justify-center items-end gap-4 sm:gap-6">
            <CountdownUnit value={countdown.days} label="Days" />
            <span className="text-2xl font-black text-primary/60 mb-8">:</span>
            <CountdownUnit value={countdown.hours} label="Hours" />
            <span className="text-2xl font-black text-primary/60 mb-8">:</span>
            <CountdownUnit value={countdown.minutes} label="Minutes" />
            <span className="text-2xl font-black text-primary/60 mb-8">:</span>
            <CountdownUnit value={countdown.seconds} label="Seconds" />
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="mt-16 flex flex-col items-center gap-2 opacity-40 cursor-pointer"
          onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-[9px] uppercase tracking-[0.3em] text-gray-500 font-bold">Scroll</span>
          <ArrowDown className="w-5 h-5 text-primary" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
