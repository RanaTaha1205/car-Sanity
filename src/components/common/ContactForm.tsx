"use client"

import React from 'react';
import { Send, Sparkles } from 'lucide-react';

const ContactForm = () => {
  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Full Identity</label>
          <input
            type="text"
            placeholder="John Doe"
            className="w-full p-5 bg-[#0f172a] text-white text-sm border border-white/5 focus:ring-1 focus:ring-primary outline-none rounded-2xl transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Email Protocol</label>
          <input
            type="email"
            placeholder="john@example.com"
            className="w-full p-5 bg-[#0f172a] text-white text-sm border border-white/5 focus:ring-1 focus:ring-primary outline-none rounded-2xl transition-all"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Subject</label>
        <select className="w-full p-5 bg-[#0f172a] text-white text-sm border border-white/5 focus:ring-1 focus:ring-primary outline-none rounded-2xl transition-all appearance-none cursor-pointer">
          <option>Premium Detailing Package</option>
          <option>Precision Mechanical Repair</option>
          <option>Bespoke Restoration Project</option>
          <option>General Concierge Inquiry</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Detailed Requirements</label>
        <textarea
          placeholder="Please describe your vehicle and requirements..."
          rows={5}
          className="w-full p-5 bg-[#0f172a] text-white text-sm border border-white/5 focus:ring-1 focus:ring-primary outline-none rounded-2xl transition-all resize-none"
        ></textarea>
      </div>

      <button className="w-full bg-primary text-dark font-black py-6 rounded-2xl flex items-center justify-center gap-4 uppercase tracking-[0.2em] text-xs hover:bg-white transition-all shadow-3xl group">
        Initialize Request <Send size={18} className="group-hover:translate-x-1 transition-transform" />
      </button>

      <div className="flex items-center justify-center gap-2 text-[9px] text-gray-600 font-bold uppercase tracking-[0.3em]">
        <Sparkles size={12} className="text-primary" /> End-to-End Encrypted Communication
      </div>
    </form>
  );
};

export default ContactForm;
