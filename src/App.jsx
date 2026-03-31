import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Events from './components/Events';
import Rules from './components/Rules';
import Registration from './components/Registration';
import Footer from './components/Footer';
import ParticlesBg from './components/ParticlesBg';
import ProgressIndicator from './components/ProgressIndicator';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'react-hot-toast';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [step, setStep] = useState(1);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  
  const [rulesAccepted, setRulesAccepted] = useState(false);
  const [selectedEvents, setSelectedEvents] = useState([]);
  const [isRegistered, setIsRegistered] = useState(() => {
    try {
      return localStorage.getItem("registered") === "true";
    } catch (e) {
      console.warn("LocalStorage access denied.");
      return false;
    }
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Secret Shortcut: Ctrl + Alt + A
      if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'a') {
        setShowAdminLogin(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (passwordInput.trim() === (import.meta.env.VITE_ADMIN_PASSWORD || 'admin123')) {
      setIsAdmin(true);
      setShowAdminLogin(false);
      toast.success("Admin mode unlocked! 🛠️", {
        style: {
          background: '#3b82f6',
          color: '#fff',
          fontWeight: 'bold',
        }
      });
    } else {
      toast.error("Invalid credentials.");
    }
    setPasswordInput('');
  };

  useEffect(() => {
    try {
      localStorage.setItem("registered", isRegistered);
    } catch (e) {
      console.warn("Could not save registration state.");
    }
  }, [isRegistered]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const glow = document.getElementById('mouse-glow');
      if (glow) {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-white selection:bg-primary/30 overflow-x-hidden">
      <Toaster position="top-right" toastOptions={{ style: { background: '#1e1b4b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />
      
      {/* Admin Login Modal */}
      <AnimatePresence>
        {showAdminLogin && !isAdmin && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl">
            <motion.div 
               initial={{ scale: 0.8, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.8, opacity: 0 }}
               className="bg-[#121217] border border-white/10 p-10 rounded-3xl w-full max-w-sm shadow-[0_0_50px_rgba(59,130,246,0.3)]"
            >
               <h3 className="text-2xl font-black mb-6 text-center tracking-tighter">Admin <span className="text-primary italic">Terminal</span></h3>
               <form onSubmit={handleAdminLogin} className="space-y-6">
                  <input 
                    autoFocus
                    type="password" 
                    placeholder="Enter Secret Key"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none focus:border-primary transition-all text-center text-xl font-bold tracking-widest"
                  />
                  <div className="flex gap-4">
                     <button type="button" onClick={() => setShowAdminLogin(false)} className="flex-1 py-4 bg-white/5 hover:bg-white/10 rounded-xl font-bold">Cancel</button>
                     <button type="submit" className="flex-1 py-4 bg-primary rounded-xl font-bold">Access</button>
                  </div>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Admin Indicator / Login Bypass */}
      {isAdmin ? (
        <div className="fixed bottom-6 right-6 z-[9999] px-6 py-3 bg-emerald-500 text-white font-black rounded-full shadow-2xl flex items-center gap-3 animate-pulse cursor-pointer uppercase text-[10px] tracking-widest" onClick={() => setIsAdmin(false)}>
           <div className="w-2 h-2 rounded-full bg-white"></div>
           ADMIN MODE ACTIVATED
        </div>
      ) : (
        <div 
          onClick={() => setShowAdminLogin(true)}
          className="fixed bottom-6 right-6 z-[9999] px-3 py-1.5 border border-white/10 rounded-full opacity-20 hover:opacity-100 hover:bg-white/5 transition-all duration-300 cursor-pointer text-[9px] font-black uppercase tracking-widest text-gray-500"
        >
          Developer
        </div>
      )}

      <ParticlesBg />
      <div 
        id="mouse-glow" 
        className="fixed w-[400px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 z-0 opacity-50 transition-all duration-300 ease-out"
      />
      
      <Navbar setStep={setStep} currentStep={step} />

      <main className="relative pt-28 pb-20 z-10">
        <div className="w-full flex justify-center mb-10 px-4">
           <div className="w-full max-w-3xl">
              <ProgressIndicator currentStep={step} />
           </div>
        </div>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <Hero setStep={setStep} isAdmin={isAdmin} />
              <Events 
                setStep={setStep} 
                isAdmin={isAdmin} 
                selectedEvents={selectedEvents} 
                setSelectedEvents={setSelectedEvents} 
              />
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <Rules 
                setStep={setStep} 
                rulesAccepted={rulesAccepted} 
                setRulesAccepted={setRulesAccepted} 
                isAdmin={isAdmin}
                selectedEvents={selectedEvents}
              />
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <Registration 
                setStep={setStep} 
                isRegistered={isRegistered} 
                setIsRegistered={setIsRegistered} 
                isAdmin={isAdmin}
                selectedEvents={selectedEvents}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default App;
