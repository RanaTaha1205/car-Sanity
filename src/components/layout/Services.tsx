import React from 'react';
import { Wrench, ArrowRight } from 'lucide-react';
import { SERVICES } from '@/lib/constants';

const Services = () => (
  <section id="services" className="py-40 bg-[#1e293b]">
    <div className="container mx-auto px-6 lg:px-12">
      <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-10">
        <div className="max-w-3xl">
          <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">OUR SUITE</span>
          <h2 className="text-5xl lg:text-7xl font-black text-white font-heading tracking-tighter leading-[0.9] uppercase italic">
            Superior <span className="text-primary">Detaling</span> <br /> & Repair Systems
          </h2>
        </div>
        <p className="text-gray-400 max-w-sm mb-4 leading-relaxed font-medium">
          Utilizing proprietary chemical compounds and aerospace-grade tools for unmatched automotive restoration.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {SERVICES.map((s) => (
          <div key={s.id} className="group bg-[#0f172a] p-3 rounded-[32px] border border-white/5 hover:border-primary/50 transition-all duration-500 hover:shadow-3xl">
            <div className="relative h-72 overflow-hidden rounded-[24px] mb-8">
              <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-6 left-6 bg-primary p-4 rounded-2xl shadow-2xl group-hover:scale-110 transition-transform">
                <Wrench size={24} className="text-dark" />
              </div>
            </div>
            <div className="px-8 pb-10">
              <h3 className="text-2xl font-black text-white mb-4 group-hover:text-primary transition-colors tracking-tighter uppercase italic">{s.title}</h3>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed font-medium line-clamp-3">{s.description}</p>
              <a href="#contact" className="text-white font-black text-xs uppercase tracking-[0.2em] flex items-center gap-4 group-hover:gap-6 transition-all">
                Details <ArrowRight size={18} className="text-primary" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;