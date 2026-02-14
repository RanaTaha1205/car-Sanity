import React from 'react';
import { ArrowRight, Wrench, Headphones, Sparkles } from 'lucide-react';

const Hero = () => (
  <section className="relative min-h-svh  pt-20 md:pt-40 overflow-hidden">
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=2000"
        alt="Mechanic working on car"
        className="w-full h-full object-cover scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/80 to-transparent"></div>
    </div>

    <div className="container mx-auto px-6 lg:px-12 relative z-10 grid lg:grid-cols-2">
      <div className="max-w-2xl">
        <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px] flex items-center gap-4 mb-8">
          <div className="w-12 h-0.5 bg-primary"></div> DRIVE WITH CONFIDENCE
        </span>
        <h1 className="text-6xl lg:text-[100px] font-black text-white leading-[0.9] mb-10 font-heading tracking-tighter">
          Premium <br />
          <span className="text-primary">Detailing</span> <br />
          Solutions
        </h1>
        <p className="text-gray-400 text-xl mb-12 max-w-lg leading-relaxed font-medium">
          Experience world-class automotive care that preserves your vehicle's peak aesthetic and mechanical performance.
        </p>
        <div className="flex flex-wrap gap-6">
          <a href="#contact" className="bg-primary text-dark font-black px-10 py-5 uppercase tracking-widest text-xs hover:bg-white transition-all shadow-[0_20px_40px_rgba(249,191,41,0.2)]">
            Book Appointment
          </a>
          <button className="border border-white/20 text-white font-black px-10 py-5 uppercase tracking-widest text-xs flex items-center gap-3 hover:bg-white/10 transition-all">
            Read More <ArrowRight size={18} className="text-primary" />
          </button>
        </div>
      </div>
    </div>

    <div className="relative hidden lg:block px-12 z-20 translate-y-1/2">
      <div className="grid grid-cols-3 gap-0 shadow-2xl rounded-3xl overflow-hidden border border-white/5 backdrop-blur-md">
        <div className="bg-[#1e293b]/90 p-12 group hover:bg-primary transition-colors cursor-pointer border-r border-white/5">
          <Wrench size={32} className="text-primary group-hover:text-dark mb-6 transition-colors" />
          <h3 className="text-white group-hover:text-dark font-black text-2xl mb-4 tracking-tighter uppercase italic">Master Craftsmanship</h3>
          <p className="text-gray-400 group-hover:text-dark/80 text-sm font-medium leading-relaxed">Dedicated specialists with decades of experience in high-end luxury vehicle preservation.</p>
        </div>
        <div className="bg-primary p-12 group  border-dark/5">
          <Headphones size={32} className="text-dark mb-6" />
          <h3 className="text-dark font-black text-2xl mb-4 tracking-tighter uppercase italic">24/7 Concierge Support</h3>
          <p className="text-dark/70 text-sm font-medium leading-relaxed">Always here to assist with emergency requests and specialized detailing consultations.</p>
        </div>
        <div className="bg-[#1e293b]/90 p-12 group hover:bg-primary transition-colors cursor-pointer">
          <Sparkles size={32} className="text-primary group-hover:text-dark mb-6 transition-colors" />
          <h3 className="text-white group-hover:text-dark font-black text-2xl mb-4 tracking-tighter uppercase italic">Precision Restoration</h3>
          <p className="text-gray-400 group-hover:text-dark/80 text-sm font-medium leading-relaxed">Using proprietary technology to achieve a showroom finish that far exceeds factory standards.</p>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;