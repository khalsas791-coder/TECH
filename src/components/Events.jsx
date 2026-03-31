import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, Palette, Users, Cpu, Zap, Edit2, MousePointer2, Plus, ArrowRight, CheckCircle } from 'lucide-react';
import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../firebase';
import AdminEditableImage from './AdminEditableImage';
import { toast } from 'react-hot-toast';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_CONFIG = [
  { 
    id: 'cat1', 
    title: "Technical Events", 
    icon: Cpu, 
    category: 'technical', 
    color: 'primary',
    gradient: 'from-primary/20 to-transparent',
    accent: "border-primary/20 hover:border-primary/40 hover:shadow-primary/10" 
  },
  { 
    id: 'cat2', 
    title: "Creative Events", 
    icon: Palette, 
    category: 'creative', 
    color: 'secondary',
    gradient: 'from-secondary/20 to-transparent',
    accent: "border-secondary/20 hover:border-secondary/40 hover:shadow-secondary/10" 
  },
  { 
    id: 'cat3', 
    title: "Engagement & Fun", 
    icon: Users, 
    category: 'fun', 
    color: 'accent',
    gradient: 'from-accent/20 to-transparent',
    accent: "border-accent/20 hover:border-accent/40 hover:shadow-accent/10" 
  },
];

const getEventKey = (e) => e.dbId || String(e.id);

const Events = ({ setStep, isAdmin, selectedEvents, setSelectedEvents }) => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const toggleEvent = (event) => {
    const key = getEventKey(event);
    setSelectedEvents(prev => {
      const exists = prev.find(e => getEventKey(e) === key);
      if (exists) {
        toast(`${event.title} removed`, { icon: '–', duration: 1500 });
        return [];
      }
      
      toast.success(`${event.title} selected!`, { duration: 1500 });
      return [event];
    });
  };

  const defaultEvents = [
    { id: 1, title: "Project Exhibition", desc: "Hardware & Software showcase — present your innovation to industry experts.", category: 'technical', badge: "Popular" },
    { id: 2, title: "E-Tronics", desc: "Circuit design & electronics challenge with in-house components.", category: 'technical' },
    { id: 3, title: "Ideathon", desc: "Industry problem solving through rapid ideation and collaborative thinking.", category: 'technical' },
    { id: 4, title: "Photography", desc: "Visual storytelling through lens — theme-based competitive photography.", category: 'creative' },
    { id: 5, title: "Poster Presentation", desc: "Information design & aesthetics — showcase your knowledge visually.", category: 'creative' },
    { id: 6, title: "Click Brain", desc: "Technical rapid quiz with buzzer rounds and elimination challenges.", category: 'fun', badge: "High Energy" },
    { id: 7, title: "Campus Connect", desc: "Social & networking treasure hunt across the campus.", category: 'fun' },
    { id: 8, title: "Vinyaasa", desc: "Grand cultural celebration — music, dance & entertainment showcase.", category: 'fun', badge: "Grand Finale" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'events'));
        const fbEvents = querySnapshot.docs.map(d => ({ dbId: d.id, ...d.data() }));
        setEvents(fbEvents.length > 0 ? fbEvents : defaultEvents);
      } catch (e) {
        console.warn("Firestore unavailable — using defaults.");
        setEvents(defaultEvents);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (loading) return;
    const cards = cardsRef.current.filter(Boolean);
    gsap.fromTo(cards, 
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        }
      }
    );
  }, [loading]);

  const handleUpdate = async (item, field, value) => {
    if (!isAdmin) return;
    try {
      const docId = item.dbId || String(item.id);
      const docRef = doc(db, 'events', docId);
      const dataToSave = item.dbId ? { [field]: value } : { ...item, [field]: value };
      delete dataToSave.dbId;
      await setDoc(docRef, dataToSave, { merge: true });
      toast.success("Cloud synced!");
      setEvents(prev => prev.map(e => (e.dbId || String(e.id)) === docId ? { ...e, [field]: value, dbId: docId } : e));
    } catch (e) {
      toast.error("Sync Failed");
    }
  };

  const groupedEvents = CATEGORY_CONFIG.map(cat => ({
    ...cat,
    items: events.filter(e => e.category === cat.category)
  }));

  const isEventSelected = (item) =>
    selectedEvents.some(e => getEventKey(e) === getEventKey(item));

  return (
    <section id="events" ref={sectionRef} className="py-24 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/5 blur-[200px] rounded-full -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-secondary/5 blur-[150px] rounded-full -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6"
          >
            <Zap className="w-3 h-3 text-primary fill-current" />
            Step 1 of 3 — Event Selection
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase">
            Featured <span className="text-primary italic">Events</span>
          </h2>
          <div className="w-32 h-1.5 bg-primary mx-auto rounded-full mb-6 relative">
            <div className="absolute inset-0 bg-primary blur-md rounded-full" />
          </div>
          <p className="text-gray-400 max-w-xl mx-auto uppercase tracking-widest text-sm font-bold">
            Select an event below. You can only participate in exactly ONE event across all sections.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {[1, 2, 3].map(i => (
              <div key={i} className="rounded-3xl p-8 border border-white/5 bg-white/[0.02] animate-pulse h-80" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {groupedEvents.map((cat, idx) => {
              const IconComponent = cat.icon;
              const catSelected = cat.items.filter(item => isEventSelected(item)).length;
              return (
                <div 
                  key={cat.id} 
                  ref={el => cardsRef.current[idx] = el}
                  className={`glass-morphism rounded-3xl p-8 border-2 transition-all duration-500 group hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] ${cat.accent}`}
                  style={{ opacity: 0 }}
                >
                  {/* Card Header */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-4 bg-${cat.color}/10 rounded-2xl border border-${cat.color}/20 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className={`w-8 h-8 text-${cat.color}`} />
                      </div>
                      {catSelected > 0 && (
                        <div className="px-3 py-1.5 bg-primary/20 border border-primary/30 rounded-full text-[10px] font-black text-primary uppercase tracking-wider">
                          {catSelected} Selected
                        </div>
                      )}
                    </div>
                    <span className="text-[9px] font-black tracking-[0.3em] text-white/30 uppercase block mb-1">
                      {cat.category}
                    </span>
                    <h3 className="text-xl font-black tracking-tight">{cat.title}</h3>
                  </div>
                  
                  {/* Event Items */}
                  <div className="space-y-3">
                    {cat.items.map((item, i) => {
                      const isSelected = isEventSelected(item);
                      return (
                        <div 
                          key={item.dbId || item.id || i}
                          onClick={() => !isAdmin && toggleEvent(item)}
                          className={`relative flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 cursor-pointer group/item ${
                            isSelected 
                              ? 'bg-primary/15 border-primary/40 shadow-[0_0_20px_rgba(59,130,246,0.2)]' 
                              : 'bg-white/[0.03] border-white/5 hover:bg-white/[0.07] hover:border-white/15 hover:translate-y-[-2px]'
                          }`}
                        >
                          {item.imageUrl && (
                            <div className="w-full h-40 mb-6 rounded-xl overflow-hidden opacity-90 group-hover/item:opacity-100 transition-opacity flex-shrink-0">
                              <AdminEditableImage 
                                src={item.imageUrl} 
                                alt="Event Banner" 
                                className="w-full h-full rounded-xl"
                                isAdmin={isAdmin}
                                onUpload={(url) => handleUpdate(item, 'imageUrl', url)}
                              />
                            </div>
                          )}
                          {!item.imageUrl && isAdmin && (
                            <div className="w-full h-12 border border-dashed border-white/20 rounded-xl mb-6 flex items-center justify-center cursor-pointer hover:bg-white/5 relative overflow-hidden flex-shrink-0">
                              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-primary">Add Event Image</span>
                              <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={async (e) => {
                                const file = e.target.files[0];
                                if(!file) return;
                                const toastId = toast.loading("Uploading...");
                                try {
                                  const storageRef = ref(storage, `events/${Date.now()}_${file.name}`);
                                  await uploadBytes(storageRef, file);
                                  const url = await getDownloadURL(storageRef);
                                  handleUpdate(item, 'imageUrl', url);
                                  toast.success("Image added!", { id: toastId });
                                } catch (err) {
                                  toast.error("Upload failed", { id: toastId });
                                }
                              }} />
                            </div>
                          )}
                          <div className="flex items-center justify-between">
                            <div className="flex-1 mr-3">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 
                                  contentEditable={isAdmin}
                                  suppressContentEditableWarning
                                  onBlur={(e) => handleUpdate(item, 'title', e.target.innerText)}
                                  className={`font-bold text-sm text-white group-hover/item:text-primary transition-colors outline-none ${isSelected ? 'text-primary' : ''} ${isAdmin ? 'bg-white/5 px-1 rounded' : ''}`}
                                >
                                  {item.title}
                                </h4>
                                {item.badge && (
                                  <span className="text-[8px] px-1.5 py-0.5 bg-amber-500/20 border border-amber-500/30 text-amber-400 font-black rounded-full uppercase tracking-wider">
                                    {item.badge}
                                  </span>
                                )}
                                {isAdmin && <Edit2 className="w-3 h-3 text-white/20" />}
                              </div>
                              {isAdmin && <Edit2 className="w-3 h-3 opacity-0 group-hover/item:opacity-100 transition-opacity text-white/20" />}
                            </div>
                            <p 
                              contentEditable={isAdmin}
                              suppressContentEditableWarning
                              onBlur={(e) => handleUpdate(item, 'desc', e.target.innerText)}
                              className={`text-[11px] text-gray-500 leading-relaxed outline-none line-clamp-2 ${isAdmin ? 'hover:text-gray-300' : ''}`}
                            >
                              {item.desc}
                            </p>
                          </div>
                          <div className={`w-8 h-8 rounded-xl border flex items-center justify-center transition-all flex-shrink-0 ${
                            isSelected 
                              ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' 
                              : 'border-white/10 text-white/30 group-hover/item:border-primary/50 group-hover/item:text-primary'
                          }`}>
                            {isSelected 
                              ? <CheckCircle className="w-4 h-4 fill-current" /> 
                              : <Plus className="w-4 h-4" />
                            }
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 pt-5 border-t border-white/5">
                    <p className={`text-[10px] font-black uppercase tracking-[0.2em] text-${cat.color}/60`}>
                      {cat.items.length} Events Available
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* CTA Area */}
        <div className="mt-24 flex flex-col items-center gap-6">
          <button 
            onClick={() => {
              if (selectedEvents.length === 0 && !isAdmin) {
                toast.error("Please select at least one event to continue.");
                return;
              }
              setStep(2);
            }}
            className={`relative px-14 py-5 font-black uppercase tracking-[0.25em] text-sm rounded-2xl flex items-center gap-4 transition-all duration-500 group overflow-hidden ${
              selectedEvents.length > 0 || isAdmin
                ? 'bg-primary text-white hover:scale-105 hover:shadow-[0_0_50px_rgba(59,130,246,0.5)]' 
                : 'bg-white/5 text-gray-500 border border-white/10 cursor-not-allowed'
            }`}
          >
            {(selectedEvents.length > 0 || isAdmin) && (
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-primary to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            )}
            <span className="relative z-10">
              {selectedEvents.length > 0 
                ? `Continue with ${selectedEvents.length} Event${selectedEvents.length > 1 ? 's' : ''}` 
                : 'Select Events to Continue'
              }
            </span>
            <div className="relative z-10 w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <ArrowRight className="w-5 h-5" />
            </div>
          </button>

          {selectedEvents.length === 0 && (
            <p className="text-gray-600 text-xs uppercase tracking-widest font-bold">
              ↑ Click any event card above to select
            </p>
          )}
        </div>
      </div>

      {/* Floating Summary Bar */}
      <AnimatePresence>
        {selectedEvents.length > 0 && !isAdmin && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-2xl px-4 sm:px-6"
          >
            <div className="glass-morphism p-4 sm:p-5 rounded-2xl border border-primary/40 shadow-[0_10px_40px_rgba(0,0,0,0.6)] flex items-center justify-between gap-4">
               <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                     <Zap className="w-5 h-5 text-primary fill-current" />
                  </div>
                  <div className="min-w-0">
                     <h5 className="font-black text-white text-sm uppercase tracking-wider">
                       {selectedEvents.length} Event{selectedEvents.length > 1 ? 's' : ''} Selected
                     </h5>
                     <p className="text-[10px] text-gray-500 uppercase tracking-widest truncate">
                        {selectedEvents.map(e => e.title).join(" · ")}
                     </p>
                  </div>
               </div>
               <button 
                 onClick={() => setStep(2)}
                 className="px-5 py-3 bg-primary text-white font-black uppercase tracking-widest text-[10px] rounded-xl hover:scale-105 transition-all shadow-primary/30 shadow-lg flex-shrink-0 flex items-center gap-2"
               >
                 Rules
                 <ArrowRight className="w-3.5 h-3.5" />
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Events;
