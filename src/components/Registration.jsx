import React, { useState, useEffect } from 'react';
import { ExternalLink, CreditCard, QrCode, CheckCircle2, ShieldCheck, Lock, AlertTriangle, Edit2, Upload, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { db } from '../firebase';
import { collection, getDocs, doc, setDoc } from 'firebase/firestore';

const Registration = ({ setStep, isRegistered, setIsRegistered, isAdmin, selectedEvents }) => {
  const [showFormModal, setShowFormModal] = useState(false);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [settings, setSettings] = useState({
    dbId: null,
    pricing: '₹499.00',
    upiId: 'tfest2026@hdfc',
    googleFormUrl: 'https://forms.gle/dummy-techfest-2026',
    notes: '* Upload payment screenshot in the form if missed. Verified within 24hrs.'
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'settings'));
        if (!querySnapshot.empty) {
          const docData = querySnapshot.docs[0];
          setSettings(prev => ({ ...prev, dbId: docData.id, ...docData.data() }));
        }
      } catch (e) {
        console.warn("Settings fetch failed — using defaults.");
      }
    };
    fetchSettings();
  }, []);

  const handleUpdate = async (field, value) => {
    if (!isAdmin) return;
    try {
      const docId = settings.dbId || 'global_settings';
      const docRef = doc(db, 'settings', docId);
      const dataToSave = settings.dbId ? { [field]: value } : { ...settings, [field]: value };
      delete dataToSave.dbId;
      await setDoc(docRef, dataToSave, { merge: true });
      toast.success("Settings updated!");
      setSettings(prev => ({ ...prev, [field]: value, dbId: docId }));
    } catch (e) {
      toast.error("Sync Failed");
    }
  };

  const handleRegisterClick = () => {
    window.open(settings.googleFormUrl || 'https://forms.gle/dummy-techfest-2026', '_blank');
    setShowFormModal(true);
  };

  const handleConfirmRegistration = (submitted) => {
    if (submitted) {
      setIsRegistered(true);
      localStorage.setItem("registrationDone", "true");
      toast.success("Spot Secured! Payment terminal unlocked. 🔓", {
        duration: 4000,
        icon: '🎉',
      });
    } else {
      toast.error("Please complete the registration form first.", {
        duration: 4000,
        icon: '⚠️',
      });
    }
    setShowFormModal(false);
  };

  const handleConfirmPayment = () => {
    if (!isRegistered) {
      toast.error("Complete registration first!");
      return;
    }
    if (!uploadedFile) {
      toast.error("Please upload your payment screenshot first.");
      return;
    }
    setPaymentConfirmed(true);
    toast.success("Payment Details Submitted! We'll verify within 24 hours. 🎊", {
      duration: 5000,
      icon: '✅',
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);
      toast.success(`Screenshot selected: ${file.name}`);
    }
  };

  const copyUPI = () => {
    navigator.clipboard.writeText(settings.upiId);
    toast.success("UPI ID Copied! 📋");
  };

  return (
    <section id="register" className="py-24 bg-background/50 relative overflow-hidden min-h-screen">
      {/* Decorative bg glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 blur-[150px] rounded-full pointer-events-none" />

      {/* Form Confirmation Modal */}
      <AnimatePresence>
        {showFormModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFormModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative glass-morphism border border-white/10 rounded-3xl p-8 md:p-10 max-w-md w-full shadow-[0_0_60px_rgba(59,130,246,0.2)]"
              style={{ zIndex: 201 }}
            >
              <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center text-amber-400 mb-6 border border-amber-500/20">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black mb-3 uppercase tracking-tighter">Form Submitted?</h3>
              <p className="text-gray-400 mb-8 leading-relaxed text-sm">
                Have you successfully submitted the Google registration form? 
                Payment access is only granted after registration is confirmed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => handleConfirmRegistration(false)}
                  className="flex-1 py-4 bg-white/5 border border-white/10 rounded-xl font-bold uppercase tracking-widest text-[11px] hover:bg-white/10 transition-all"
                >
                  No, Go Back
                </button>
                <button 
                  onClick={() => handleConfirmRegistration(true)}
                  className="flex-1 py-4 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-[11px] hover:scale-105 transition-all shadow-lg shadow-primary/30"
                >
                  Yes, I'm Done ✓
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Step 3 of 3 — Final Stage
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase">
            Secure Your <span className="text-primary italic">Spot</span>
          </h2>
          <p className="text-gray-400 max-w-md uppercase tracking-widest text-sm font-bold">
            Registration &amp; Payment Gateway
          </p>
        </div>

        {/* Selected Events Summary */}
        {selectedEvents && selectedEvents.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 p-5 rounded-2xl glass-morphism border border-primary/20"
          >
            <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 mb-3">Registering For:</p>
            <div className="flex flex-wrap gap-2">
              {selectedEvents.map((event, i) => (
                <span key={i} className="px-3 py-1.5 bg-primary/10 border border-primary/30 text-primary text-xs font-bold rounded-full uppercase tracking-wider">
                  {event.title}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel: Register */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-morphism rounded-3xl p-8 md:p-10 border border-white/10 flex flex-col justify-between group hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.1)]"
          >
            <div>
              <div className="flex justify-between items-start mb-8">
                <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300 border border-primary/20">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                {isRegistered && (
                  <div className="px-4 py-2 bg-emerald-500/20 border border-emerald-500/40 rounded-full text-[10px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-2">
                     <ShieldCheck className="w-3 h-3" />
                     Registered ✓
                  </div>
                )}
              </div>
              <h3 className="text-2xl md:text-3xl font-black mb-4">Register for Events</h3>
              <p className="text-gray-400 leading-relaxed mb-8 text-sm">
                Fill out the official registration form to participate in TechFest 2026. 
                You must complete this step to unlock the payment terminal.
              </p>
              
              <ul className="space-y-3 mb-10">
                {[
                  "One form covers all selected events",
                  "Instant confirmation email sent",
                  "Access to student dashboard",
                  "Priority tech support during fest"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(59,130,246,1)]" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <button 
                onClick={handleRegisterClick}
                className={`w-full py-5 rounded-2xl flex items-center justify-center gap-3 font-bold uppercase tracking-[0.2em] text-sm transition-all duration-300 group/btn ${
                  isRegistered 
                    ? 'bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/20' 
                    : 'bg-primary text-white hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]'
                }`}
              >
                {isRegistered ? (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    Registration Submitted
                  </>
                ) : (
                  <>
                    Open Registration Form
                    <ExternalLink className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
              {!isRegistered && (
                <p className="text-center text-[10px] text-gray-600 uppercase tracking-widest">
                  After submitting, return here to unlock payment
                </p>
              )}
            </div>
          </motion.div>

          {/* Right Panel: Payment */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative group"
          >
            {/* LOCKED OVERLAY */}
            <AnimatePresence>
              {!isRegistered && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 rounded-3xl overflow-hidden"
                >
                  <div className="absolute inset-0 bg-[#0a0a0c]/70 backdrop-blur-sm flex flex-col items-center justify-center text-center p-8">
                    <motion.div 
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                      className="w-20 h-20 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-black/50"
                    >
                      <Lock className="w-8 h-8 text-white/30" />
                    </motion.div>
                    <h4 className="text-xl font-bold mb-2 uppercase tracking-tighter text-white/70">Payment Locked</h4>
                    <p className="text-gray-600 text-sm font-bold uppercase tracking-[0.2em]">Complete registration to unlock</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div 
              animate={{ 
                filter: isRegistered ? "blur(0px)" : "blur(3px)", 
                opacity: isRegistered ? 1 : 0.35 
              }}
              transition={{ duration: 0.6 }}
              className="glass-morphism rounded-3xl p-8 md:p-10 border border-white/10 flex flex-col h-full hover:border-secondary/30 transition-all duration-500 hover:shadow-[0_0_40px_rgba(168,85,247,0.1)]"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="w-14 h-14 bg-secondary/20 rounded-2xl flex items-center justify-center text-secondary border border-secondary/20">
                  <CreditCard className="w-7 h-7" />
                </div>
                {paymentConfirmed && (
                  <div className="px-4 py-2 bg-emerald-500/20 border border-emerald-500/40 rounded-full text-[10px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3" />
                    Submitted
                  </div>
                )}
              </div>
              <h3 className="text-2xl md:text-3xl font-black mb-6">Complete Payment</h3>
              
              {/* Pricing */}
              <div className="bg-white/5 rounded-2xl p-6 border border-white/5 mb-6">
                 <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-xs">Total Entry Fee</span>
                    <div className="flex items-center gap-2">
                       <span 
                         contentEditable={isAdmin}
                         suppressContentEditableWarning
                         onBlur={(e) => handleUpdate('pricing', e.target.innerText)}
                         className={`text-2xl font-black text-white outline-none ${isAdmin ? 'bg-white/5 px-2 rounded' : ''}`}
                       >
                         {settings.pricing}
                       </span>
                       {isAdmin && <Edit2 className="w-3 h-3 opacity-20" />}
                    </div>
                 </div>
                 <div className="flex justify-between items-center text-secondary text-xs border-t border-white/5 pt-4">
                    <span className="font-bold">Includes:</span>
                    <span>All selected events</span>
                 </div>
              </div>

              {/* QR + UPI */}
              <div className="flex gap-6 items-start mb-6">
                 <div className="w-36 h-36 glass-morphism rounded-2xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-3 text-gray-500 group-hover:border-secondary/50 transition-colors flex-shrink-0">
                    <QrCode className="w-10 h-10 opacity-30" />
                    <span className="text-[9px] uppercase font-black tracking-widest text-center">QR Code<br/>Coming Soon</span>
                 </div>
                 <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                       <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">UPI ID</p>
                       {isAdmin && <Edit2 className="w-3 h-3 opacity-20" />}
                    </div>
                    <div className="p-4 bg-black/40 rounded-xl border border-white/10 flex items-center justify-between gap-2 mb-4">
                       <span 
                         contentEditable={isAdmin}
                         suppressContentEditableWarning
                         onBlur={(e) => handleUpdate('upiId', e.target.innerText)}
                         className="font-bold text-sm outline-none font-mono"
                       >
                         {settings.upiId}
                       </span>
                       {!isAdmin && (
                         <button 
                           onClick={copyUPI} 
                           className="px-3 py-1 bg-secondary/20 text-secondary text-xs font-bold rounded-lg hover:bg-secondary/30 transition-colors border border-secondary/30"
                         >
                           Copy
                         </button>
                       )}
                    </div>
                    <p
                      contentEditable={isAdmin}
                      suppressContentEditableWarning
                      onBlur={(e) => handleUpdate('notes', e.target.innerText)}
                      className={`text-[10px] text-gray-600 leading-relaxed uppercase tracking-tighter outline-none ${isAdmin ? 'hover:text-gray-400' : ''}`}
                    >
                      {settings.notes}
                    </p>
                 </div>
              </div>

              {/* Screenshot Upload (UI only) */}
              <div className="mb-6">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Upload Payment Screenshot</p>
                <label className={`flex items-center gap-4 p-4 rounded-2xl border-2 border-dashed transition-all duration-300 cursor-pointer ${
                  uploadedFile 
                    ? 'border-emerald-500/50 bg-emerald-500/5 text-emerald-400' 
                    : 'border-white/10 bg-white/5 text-gray-500 hover:border-secondary/40 hover:bg-secondary/5 hover:text-secondary'
                }`}>
                  <Upload className="w-5 h-5 flex-shrink-0" />
                  <div className="flex-1 text-xs font-bold uppercase tracking-widest truncate">
                    {uploadedFile ? uploadedFile.name : "Click to upload screenshot"}
                  </div>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleFileChange} 
                    className="hidden"
                    disabled={!isRegistered}
                  />
                </label>
                <p className="text-[10px] text-gray-700 mt-2 uppercase tracking-widest">
                  * UI only — actual backend verification happens manually
                </p>
              </div>

              <button 
                onClick={handleConfirmPayment}
                disabled={!isRegistered || paymentConfirmed}
                className={`mt-auto w-full py-5 rounded-2xl flex items-center justify-center gap-3 font-bold uppercase tracking-[0.2em] text-sm transition-all duration-300 ${
                  paymentConfirmed
                    ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 cursor-default'
                    : isRegistered 
                      ? 'bg-secondary text-white hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]' 
                      : 'bg-white/5 text-gray-600 cursor-not-allowed'
                }`}
              >
                <ShieldCheck className="w-5 h-5" />
                {paymentConfirmed ? "Payment Submitted ✓" : "Confirm Payment"}
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Back Button */}
        <div className="mt-16 flex justify-center">
           <button 
             onClick={() => setStep(2)}
             className="px-10 py-5 bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.3em] text-xs rounded-2xl hover:bg-white/10 transition-all duration-300 flex items-center gap-3"
           >
             <ArrowLeft className="w-4 h-4" />
             Back to Rules
           </button>
        </div>
      </div>
    </section>
  );
};

export default Registration;
