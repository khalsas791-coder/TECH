import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Info, ShieldCheck, Clock, Users2, CheckCircle2, Edit2, Plus, Trash2, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { toast } from 'react-hot-toast';
import { db } from '../firebase';
import { collection, getDocs, doc, setDoc } from 'firebase/firestore';

const categoryColors = {
  Technical: 'text-primary border-primary/50 bg-primary/10',
  Creative: 'text-secondary border-secondary/50 bg-secondary/10',
  Fun: 'text-accent border-accent/50 bg-accent/10',
};

const AccordionItem = ({ event, isOpen, onClick, isAdmin, onUpdate }) => {
  const contentRef = useRef(null);

  useEffect(() => {
    if (!contentRef.current) return;
    if (isOpen) {
      gsap.to(contentRef.current, { height: 'auto', opacity: 1, duration: 0.5, ease: 'power3.out' });
    } else {
      gsap.to(contentRef.current, { height: 0, opacity: 0, duration: 0.4, ease: 'power3.in' });
    }
  }, [isOpen]);

  const handleRuleEdit = (index, value) => {
    const newRules = [...(event.rules || [])];
    newRules[index] = value;
    onUpdate(event, 'rules', newRules);
  };

  const addRule = () => {
    onUpdate(event, 'rules', [...(event.rules || []), "New rule..."]);
  };

  const removeRule = (index) => {
    const newRules = (event.rules || []).filter((_, i) => i !== index);
    onUpdate(event, 'rules', newRules);
  };

  const colorClass = categoryColors[event.category] || 'text-primary border-primary/50 bg-primary/10';

  return (
    <motion.div
      layout
      className={`mb-4 overflow-hidden border transition-all duration-500 rounded-2xl ${
        isOpen 
          ? 'glass-morphism border-primary shadow-[0_0_30px_rgba(59,130,246,0.15)]' 
          : 'bg-white/[0.03] border-white/10 hover:border-white/20'
      }`}
    >
      <button 
        onClick={onClick}
        className="w-full px-6 py-5 flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${isOpen ? 'bg-primary/20 text-primary' : 'bg-white/5 text-gray-500 group-hover:text-primary group-hover:bg-primary/10'}`}>
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className={`text-lg font-bold transition-colors ${isOpen ? 'text-primary' : 'text-white group-hover:text-primary'}`}>
              {event.name}
            </h4>
            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border ${colorClass}`}>
              {event.category}
            </span>
          </div>
        </div>
        <ChevronDown className={`w-5 h-5 transition-transform duration-400 flex-shrink-0 ml-4 ${isOpen ? 'rotate-180 text-primary' : 'text-gray-600 group-hover:text-primary'}`} />
      </button>
      
      <div ref={contentRef} className="h-0 opacity-0 overflow-hidden">
        <div className="px-6 pb-8 pt-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3 text-primary">
              <Info className="w-4 h-4 flex-shrink-0" />
              <h5 className="font-bold uppercase tracking-wider text-xs">Description</h5>
              {isAdmin && <Edit2 className="w-3 h-3 opacity-30" />}
            </div>
            <p 
              contentEditable={isAdmin}
              suppressContentEditableWarning
              onBlur={(e) => onUpdate(event, 'description', e.target.innerText)}
              className={`text-gray-400 leading-relaxed mb-6 text-sm outline-none ${isAdmin ? 'bg-white/5 p-2 rounded border border-dashed border-white/10 hover:border-primary/50' : ''}`}
            >
              {event.description}
            </p>
            
            <div className="flex items-center justify-between mb-3 text-primary">
               <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  <h5 className="font-bold uppercase tracking-wider text-xs">Rules</h5>
               </div>
               {isAdmin && (
                  <button onClick={addRule} className="p-1.5 bg-primary/10 hover:bg-primary/20 rounded-lg text-xs flex items-center gap-1 transition-colors">
                     <Plus className="w-3 h-3" /> Add
                  </button>
               )}
            </div>
            <ul className="space-y-2.5">
              {(event.rules || []).map((rule, i) => (
                <li key={i} className="flex gap-3 text-sm text-gray-400 group/rule">
                  <span className="text-primary mt-0.5 flex-shrink-0">›</span>
                  <div className="flex-1 flex items-start justify-between gap-2">
                    <span 
                      contentEditable={isAdmin}
                      suppressContentEditableWarning
                      onBlur={(e) => handleRuleEdit(i, e.target.innerText)}
                      className={`outline-none leading-relaxed ${isAdmin ? 'hover:text-white flex-1 p-1 rounded hover:bg-white/5' : ''}`}
                    >
                      {rule}
                    </span>
                    {isAdmin && (
                      <button onClick={() => removeRule(i)} className="opacity-0 group-hover/rule:opacity-100 hover:text-red-500 transition-all flex-shrink-0">
                         <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="flex flex-col gap-4">
            <div className="glass-morphism p-5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between mb-2">
                 <div className="flex items-center gap-3 text-gray-400">
                    <Users2 className="w-4 h-4 text-primary" />
                    <span className="text-xs font-bold uppercase tracking-widest">Team Size</span>
                 </div>
                 {isAdmin && <Edit2 className="w-3 h-3 opacity-20" />}
              </div>
              <p 
                contentEditable={isAdmin}
                suppressContentEditableWarning
                onBlur={(e) => onUpdate(event, 'teamSize', e.target.innerText)}
                className="text-lg font-black text-white outline-none"
              >
                {event.teamSize}
              </p>
            </div>
            
            <div className="glass-morphism p-5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between mb-2">
                 <div className="flex items-center gap-3 text-gray-400">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="text-xs font-bold uppercase tracking-widest">Duration</span>
                 </div>
                 {isAdmin && <Edit2 className="w-3 h-3 opacity-20" />}
              </div>
              <p 
                contentEditable={isAdmin}
                suppressContentEditableWarning
                onBlur={(e) => onUpdate(event, 'duration', e.target.innerText)}
                className="text-lg font-black text-white outline-none"
              >
                {event.duration}
              </p>
            </div>

            <div className="mt-2 p-4 rounded-xl bg-primary/5 border border-primary/10">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest text-center font-bold">
                📅 Event Day: April 15, 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Full rules data for all events
const ALL_DEFAULT_RULES = [
  { 
    id: 1, name: "Project Exhibition", category: "Technical", 
    description: "Showcase your hardware or software innovations. Teams must demonstrate a working prototype and explain the technical aspects clearly.", 
    rules: ["Working model/prototype is mandatory", "Display chart or PPT required", "Demo time: 15 minutes per team", "Judges may ask technical questions", "College students only"], 
    teamSize: "1–4 Members", duration: "4 Hours" 
  },
  { 
    id: 2, name: "E-Tronics", category: "Technical", 
    description: "Circuit design and electronics challenge. Participants solve real-world electronics problems within a given time frame using components provided.", 
    rules: ["All components provided on-site", "No external components allowed", "Time limit strictly enforced", "Must submit circuit diagram", "Individual evaluation"], 
    teamSize: "Individual", duration: "2 Hours" 
  },
  { 
    id: 3, name: "Ideathon", category: "Technical", 
    description: "Pitch your innovative idea to solve industry-level problems. Teams will brainstorm, ideate, and present within the allocated time.", 
    rules: ["Presentation-only (no hardware)", "Topic list shared 2 hours before", "Max 10 slides allowed", "Q&A session after pitch", "No pre-prepared work allowed"], 
    teamSize: "1–3 Members", duration: "1 Hour" 
  },
  { 
    id: 4, name: "Photography", category: "Creative", 
    description: "Capture the soul of TechFest through your lens. Theme-based photography where creativity meets technology in visual storytelling.", 
    rules: ["Theme revealed on event day", "Mobile or DSLR both allowed", "No post-processing/editing", "Submit by 4:00 PM sharp", "Max 3 entries per participant"], 
    teamSize: "Individual", duration: "Full Day" 
  },
  { 
    id: 5, name: "Poster Presentation", category: "Creative", 
    description: "Design an informative and visually compelling poster on a technical or social topic. Represents the intersection of design and knowledge.", 
    rules: ["A3 or A2 size poster allowed", "Handmade or digital print accepted", "Topic must be approved beforehand", "Presentation to judges required", "Include references and data"], 
    teamSize: "1–2 Members", duration: "2 Hours" 
  },
  { 
    id: 6, name: "Click Brain", category: "Fun", 
    description: "A rapid-fire technical quiz that tests your knowledge across CS, electronics, general aptitude, and current affairs in tech.", 
    rules: ["Elimination rounds format", "Buzzer round in finals", "No mobile phones allowed", "Negative marking: -1 per wrong", "Decision of quizmaster is final"], 
    teamSize: "Individual", duration: "1 Hour" 
  },
  { 
    id: 7, name: "Campus Connect", category: "Fun", 
    description: "An exciting treasure hunt across the college campus. Solve clues, complete challenges, and reach the finish line before others!", 
    rules: ["App-based clue tracking", "Campus boundaries only", "No property damage", "First team to finish wins", "Fair play expected at all times"], 
    teamSize: "2–4 Members", duration: "3 Hours" 
  },
  { 
    id: 8, name: "Vinyaasa", category: "Fun", 
    description: "The grand cultural showcase and closing ceremony. Features dance, music, and entertainment performances by student groups.", 
    rules: ["Registration mandatory to perform", "Performance slots: 10–15 min", "Appropriate content only", "Backtrack or live instruments allowed", "Judged on creativity & execution"], 
    teamSize: "2–20 Members", duration: "Full Evening" 
  },
];

const Rules = ({ setStep, rulesAccepted, setRulesAccepted, isAdmin, selectedEvents }) => {
  const [openId, setOpenId] = useState(null);
  const [rulesData, setRulesData] = useState([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const loadRules = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'rules'));
        const fbRules = querySnapshot.docs.map(d => ({ dbId: d.id, ...d.data() }));
        if (fbRules.length > 0) {
          // Filter to selected events if not admin
          if (!isAdmin && selectedEvents && selectedEvents.length > 0) {
            const filtered = fbRules.filter(r =>
              selectedEvents.some(se => 
                se.title?.toLowerCase() === r.name?.toLowerCase() || 
                se.dbId === r.dbId
              )
            );
            setRulesData(filtered.length > 0 ? filtered : fbRules);
          } else {
            setRulesData(fbRules);
          }
        } else {
          // Use local default data filtered by selection
          if (!isAdmin && selectedEvents && selectedEvents.length > 0) {
            const filtered = ALL_DEFAULT_RULES.filter(r =>
              selectedEvents.some(se => se.title?.toLowerCase() === r.name?.toLowerCase())
            );
            setRulesData(filtered.length > 0 ? filtered : ALL_DEFAULT_RULES);
          } else {
            setRulesData(ALL_DEFAULT_RULES);
          }
        }
      } catch (e) {
        console.warn("Rules fetch failed — using defaults.");
        // Filter defaults by selected events
        if (!isAdmin && selectedEvents && selectedEvents.length > 0) {
          const filtered = ALL_DEFAULT_RULES.filter(r =>
            selectedEvents.some(se => se.title?.toLowerCase() === r.name?.toLowerCase())
          );
          setRulesData(filtered.length > 0 ? filtered : ALL_DEFAULT_RULES);
        } else {
          setRulesData(ALL_DEFAULT_RULES);
        }
      }
    };
    loadRules();
  }, [selectedEvents, isAdmin]);

  // Animate section items on mount
  useEffect(() => {
    if (!rulesData.length) return;
    gsap.fromTo('.rules-accordion-item',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power3.out', delay: 0.1 }
    );
  }, [rulesData]);

  const handleUpdate = async (item, field, value) => {
    if (!isAdmin) return;
    try {
      const docId = item.dbId || String(item.id);
      const docRef = doc(db, 'rules', docId);
      const dataToSave = item.dbId ? { [field]: value } : { ...item, [field]: value };
      delete dataToSave.dbId;
      await setDoc(docRef, dataToSave, { merge: true });
      toast.success("Cloud sync complete.");
      setRulesData(prev => prev.map(r => (r.dbId || String(r.id)) === docId ? { ...r, [field]: value, dbId: docId } : r));
    } catch (e) {
      toast.error("Sync Failed");
    }
  };

  const handleContinue = () => {
    if (!rulesAccepted) {
      toast.error("Please accept all rules before proceeding!", {
        icon: '⚠️',
        duration: 3000
      });
      return;
    }
    setStep(3);
  };

  return (
    <section id="rules" ref={sectionRef} className="py-24 relative min-h-screen">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6">
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              Step 2 of 3 — Rules &amp; Guidelines
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase">
              Event <span className="text-primary italic">Rules</span>
            </h2>
            <p className="text-gray-400 max-w-md uppercase tracking-widest text-sm font-bold">
              Guidelines &amp; Participation Protocol
            </p>
          </div>
          <div className="flex gap-3">
             <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold tracking-widest uppercase text-gray-500">
                {rulesData.length} Events
             </div>
             <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold tracking-widest uppercase text-gray-500">
                Ver 2026.1
             </div>
          </div>
        </div>

        {/* Events showing note */}
        {selectedEvents && selectedEvents.length > 0 && !isAdmin && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 rounded-2xl bg-primary/5 border border-primary/20 flex items-center gap-3"
          >
            <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
              <Info className="w-4 h-4" />
            </div>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
              Showing rules for: {selectedEvents.map(e => e.title).join(', ')}
            </p>
          </motion.div>
        )}

        {/* Accordion */}
        <div className="max-w-4xl mx-auto">
          {rulesData.length === 0 ? (
            <div className="text-center py-20 text-gray-600">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-8 h-8 opacity-30" />
              </div>
              <p className="font-bold uppercase tracking-widest text-sm">Loading rules...</p>
            </div>
          ) : (
            rulesData.map((event, i) => (
              <div key={event.id || event.dbId || i} className="rules-accordion-item" style={{ opacity: 0 }}>
                <AccordionItem 
                  event={event}
                  isOpen={openId === (event.id || event.dbId || i)}
                  onClick={() => setOpenId(openId === (event.id || event.dbId || i) ? null : (event.id || event.dbId || i))}
                  isAdmin={isAdmin}
                  onUpdate={handleUpdate}
                />
              </div>
            ))
          )}
        </div>

        {/* Rules Acceptance Checkbox */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 flex justify-center"
        >
           <label className="flex items-center gap-4 cursor-pointer group p-6 rounded-2xl glass-morphism border border-white/5 hover:border-primary/20 transition-all duration-300">
              <div className="relative flex-shrink-0">
                 <input 
                   type="checkbox" 
                   className="peer hidden" 
                   checked={rulesAccepted}
                   onChange={() => setRulesAccepted(!rulesAccepted)}
                 />
                 <div className={`w-7 h-7 rounded-lg border-2 transition-all duration-300 flex items-center justify-center ${rulesAccepted ? 'border-primary bg-primary shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'border-white/20 group-hover:border-primary/50'}`}>
                   {rulesAccepted && (
                     <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                     </svg>
                   )}
                 </div>
              </div>
              <span className="text-gray-400 group-hover:text-white transition-colors uppercase tracking-[0.15em] text-[11px] font-bold leading-relaxed">
                 I have read and agree to all event guidelines &amp; rules
              </span>
           </label>
        </motion.div>

        {/* Navigation Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
           <button 
             onClick={() => setStep(1)}
             className="px-10 py-5 bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.3em] text-xs rounded-2xl hover:bg-white/10 transition-all duration-300 flex items-center gap-3 justify-center"
           >
             <ArrowLeft className="w-4 h-4" />
             Back to Events
           </button>
           <button 
             onClick={handleContinue}
             className={`px-12 py-5 font-black uppercase tracking-[0.2em] text-sm rounded-2xl flex items-center gap-3 justify-center transition-all duration-500 group ${
               rulesAccepted 
                 ? 'bg-primary text-white hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.5)]' 
                 : 'bg-white/5 text-gray-500 cursor-not-allowed border border-white/10'
             }`}
           >
             Done &amp; Continue
             <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${rulesAccepted ? 'bg-white/20 group-hover:bg-white/30' : 'bg-white/5'}`}>
                <ArrowRight className="w-5 h-5" />
             </div>
           </button>
        </div>
      </div>
    </section>
  );
};

export default Rules;
