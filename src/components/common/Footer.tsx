
import React from 'react';
import { Facebook, Twitter, Instagram, MapPin, Phone } from 'lucide-react';

interface FooterProps {
}

const Footer: React.FC<FooterProps> = () => (
  <footer className="bg-[#0f172a] pt-40 pb-16 border-t border-white/5 relative overflow-hidden">
    <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-4 gap-20 mb-32 relative z-10">
      <div className="lg:col-span-1">
        <div className="flex items-center gap-4 mb-10 group cursor-pointer">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-3xl group-hover:rotate-12 transition-transform">
            <span className="text-dark font-black text-2xl">T</span>
          </div>
          <span className="text-3xl font-black tracking-tighter text-white uppercase italic">Travice</span>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed mb-10 font-medium">
          The international standard for luxury automotive detailing and precision repair. Excellence is our only baseline.
        </p>
        <div className="flex gap-6">
          <div className="w-12 h-12 bg-[#1e293b] rounded-xl flex items-center justify-center hover:bg-primary hover:text-dark transition-all cursor-pointer shadow-3xl border border-white/5"><Facebook size={20} /></div>
          <div className="w-12 h-12 bg-[#1e293b] rounded-xl flex items-center justify-center hover:bg-primary hover:text-dark transition-all cursor-pointer shadow-3xl border border-white/5"><Twitter size={20} /></div>
          <div className="w-12 h-12 bg-[#1e293b] rounded-xl flex items-center justify-center hover:bg-primary hover:text-dark transition-all cursor-pointer shadow-3xl border border-white/5"><Instagram size={20} /></div>
        </div>
      </div>

      <div>
        <h4 className="text-white font-black uppercase text-xs tracking-[0.3em] mb-10 border-b border-primary/20 pb-4 w-fit italic">Studio Services</h4>
        <ul className="space-y-5 text-gray-500 text-xs font-black uppercase tracking-widest">
          <li className="hover:text-primary transition-colors cursor-pointer flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Exterior Systems</li>
          <li className="hover:text-primary transition-colors cursor-pointer flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Interior Restoration</li>
          <li className="hover:text-primary transition-colors cursor-pointer flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Paint Engineering</li>
          <li className="hover:text-primary transition-colors cursor-pointer flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Engine Analytics</li>
          <li className="hover:text-primary transition-colors cursor-pointer flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Electrical Repair</li>
          <li className="hover:text-primary transition-colors cursor-pointer flex items-center gap-3"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Safety Systems</li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-black uppercase text-xs tracking-[0.3em] mb-10 border-b border-primary/20 pb-4 w-fit italic">Concierge Liaison</h4>
        <ul className="space-y-8 text-gray-400 text-sm font-medium">
          <li className="flex items-start gap-4 group cursor-pointer">
            <MapPin size={20} className="text-primary mt-1 group-hover:scale-125 transition-transform" />
            <span>99 Roving St., <br /> Big City, PKU 2345</span>
          </li>
          <li className="flex items-center gap-4 group cursor-pointer">
            <Phone size={20} className="text-primary group-hover:scale-125 transition-transform" />
            <span className="font-black text-lg tracking-tighter text-white">+123-456-7890</span>
          </li>
          <li className="pt-6 border-t border-white/5">
            <p className="text-gray-500 font-black mb-3 uppercase tracking-widest text-[10px]">Active Hours :</p>
            <p className="text-xs uppercase tracking-widest font-black text-white">Mon - Sat : 8AM - 6PM</p>
            <p className="text-xs uppercase tracking-widest font-black text-gray-500">Sun : 8AM - 3PM</p>
          </li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-black uppercase text-xs tracking-[0.3em] mb-10 border-b border-primary/20 pb-4 w-fit italic">Newsletter</h4>
        <p className="text-gray-400 text-sm mb-8 leading-relaxed font-medium">Subscribe for priority booking and seasonal maintenance insights.</p>
        <div className="relative group">
          <input type="email" placeholder="Your primary email" className="w-full p-5 bg-[#1e293b] text-white text-sm border-none focus:ring-1 focus:ring-primary outline-none shadow-3xl rounded-2xl placeholder:text-gray-600 font-medium" />
          <button className="w-full bg-primary text-dark font-black py-5 mt-4 uppercase tracking-widest text-xs hover:bg-white transition-all shadow-3xl active:scale-95 rounded-2xl">Subscribe</button>
        </div>
      </div>
    </div>

    <div className="container mx-auto px-6 lg:px-12 border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center text-[9px] text-gray-600 font-black uppercase tracking-[0.4em] gap-6 relative z-10">
      <p className="text-center md:text-left">Copyright 2024 © Travice Automotive Group. Design By Rometheme.</p>
      <div className="flex gap-10">
        <button className="hover:text-primary transition-colors">Usage Terms</button>
        <button className="hover:text-primary transition-colors">Privacy</button>
        <button className="hover:text-primary transition-colors">Liaison</button>
      </div>
    </div>
  </footer>
);

export default Footer;
