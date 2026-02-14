import React from 'react';
import { UserCheck, ShieldCheck, Phone } from 'lucide-react';

const About = () => (
  <section id="about" className="py-40 lg:pt-80 bg-[#0f172a] relative overflow-hidden">
    <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-24 items-center">
      <div className="relative">
        <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">OUR HERITAGE</span>
        <h2 className="text-5xl lg:text-7xl font-black text-white mb-10 font-heading leading-[1.1] tracking-tighter uppercase italic">
          Reliability Meets <br /> <span className="text-primary">Excellence</span>
        </h2>
        <p className="text-gray-400 mb-12 text-lg leading-relaxed font-medium">
          At Travice, we combine artistic precision with engineering excellence. Our mission is to restore every vehicle to its peak aesthetic and mechanical condition, ensuring your satisfaction on every journey.
        </p>

        <div className="mb-12 space-y-6">
          <div>
            <div className="flex justify-between mb-3">
              <span className="text-white font-black text-xs uppercase tracking-widest">Detailing Precision</span>
              <span className="text-primary font-black text-xs">98%</span>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[98%] transition-all duration-1000"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-3">
              <span className="text-white font-black text-xs uppercase tracking-widest">Mechanical Reliability</span>
              <span className="text-primary font-black text-xs">95%</span>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[95%] transition-all duration-1000"></div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 mb-12">
          <div className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/5">
            <div className="p-3 bg-primary/20 rounded-xl"><UserCheck className="text-primary" /></div>
            <div>
              <h4 className="text-white font-black text-sm uppercase tracking-wider mb-1">Expert Team</h4>
              <p className="text-gray-500 text-xs">Certified Master Mechanics</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/5">
            <div className="p-3 bg-primary/20 rounded-xl"><ShieldCheck className="text-primary" /></div>
            <div>
              <h4 className="text-white font-black text-sm uppercase tracking-wider mb-1">Full Warranty</h4>
              <p className="text-gray-500 text-xs">Guaranteed Craftsmanship</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-10">
          <button className="bg-primary text-dark font-black px-10 py-5 uppercase tracking-widest text-xs hover:bg-white transition-all">Our Story</button>
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <Phone size={24} className="text-primary" />
            </div>
            <div>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">Consultation</p>
              <span className="text-white font-black text-lg tracking-tighter">+123-456-7890</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="relative z-10 rounded-[40px] overflow-hidden border-[12px] border-[#1e293b] shadow-3xl">
          <img
            src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=1200"
            alt="Mechanic detailing"
            className="w-full h-auto"
          />
        </div>
        <div className="absolute -bottom-10 -left-10 z-20 bg-primary p-10 rounded-[40px] shadow-3xl animate-bounce-slow">
          <p className="text-dark font-black text-5xl tracking-tighter mb-1">20+</p>
          <p className="text-dark font-black uppercase tracking-widest text-[10px]">Years Excellence</p>
        </div>
      </div>
    </div>
  </section>
);

export default About;