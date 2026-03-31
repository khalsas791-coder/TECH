import React from 'react';
import { Instagram, Twitter, Linkedin, Facebook, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5 bg-black/50 backdrop-blur-xl">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
             <div className="flex items-center gap-2 mb-6">
               <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                 <span className="text-xl font-bold text-white tracking-tighter italic">TF</span>
               </div>
               <span className="text-xl font-black tracking-tighter">
                 TECHFEST<span className="text-primary italic">2026</span>
               </span>
             </div>
             <p className="text-gray-500 text-sm max-w-sm leading-relaxed uppercase tracking-wider mb-8">
               A celebration of innovation, technology, and creativity. Join us as we push the boundaries of what's possible and inspire the next generation of engineers.
             </p>
             <div className="flex gap-4">
               {[Instagram, Twitter, Linkedin, Facebook, Github].map((Icon, i) => (
                 <a key={i} href="#" className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-primary/20 hover:text-primary transition-all duration-300">
                   <Icon className="w-5 h-5" />
                 </a>
               ))}
             </div>
          </div>

          <div>
             <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8">Quick Links</h4>
             <ul className="space-y-4">
               {['Explore Events', 'Read Rules', 'Registration', 'Payment'].map((item) => (
                 <li key={item}>
                   <a href="#" className="text-gray-500 hover:text-primary text-sm transition-colors uppercase tracking-widest font-bold">{item}</a>
                 </li>
               ))}
             </ul>
          </div>

          <div>
             <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8">Contact Us</h4>
             <ul className="space-y-4 text-sm text-gray-500 uppercase font-bold tracking-widest">
                <li>GNDEC College Road</li>
                <li>Ludhiana, Punjab</li>
                <li>support@techfest.com</li>
                <li>+91-98765-43210</li>
             </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="text-[10px] text-gray-600 uppercase tracking-[0.3em] font-black">
             &copy; 2026 GNDEC TECHFEST. ALL RIGHTS RESERVED.
           </p>
           <div className="flex gap-8">
              <a href="#" className="text-[10px] text-gray-600 hover:text-white uppercase tracking-tighter font-bold">Privacy Policy</a>
              <a href="#" className="text-[10px] text-gray-600 hover:text-white uppercase tracking-tighter font-bold">Terms of Use</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
