import React from 'react';

const Stats = () => (
  <section className="py-32 bg-[#0f172a] relative overflow-hidden">
    <div className="absolute inset-0 opacity-5 grayscale pointer-events-none">
      <img src="https://images.unsplash.com/photo-1517524008410-b4a1655612e5?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="Background" />
    </div>
    <div className="container mx-auto px-6 lg:px-12 relative z-10">
      <div className="grid lg:grid-cols-3 items-center divide-y lg:divide-y-0 lg:divide-x divide-white/10">
        <div className="py-12 lg:py-0 lg:pr-16 text-center lg:text-left">
          <h3 className="text-3xl font-black text-white mb-4 uppercase tracking-tighter italic">Emergency Assistance</h3>
          <p className="text-primary text-5xl lg:text-6xl font-black tracking-tighter hover:scale-105 transition-transform cursor-pointer">+123-456-7890</p>
        </div>
        <div className="py-12 lg:py-0 lg:px-16 flex flex-col items-center justify-center">
          <span className="text-8xl font-black text-white mb-2 font-heading tracking-tighter">250+</span>
          <span className="text-gray-500 font-black uppercase tracking-[0.4em] text-[10px]">Deliveries Finalized</span>
        </div>
        <div className="py-12 lg:py-0 lg:pl-16 flex flex-col items-center justify-center">
          <span className="text-8xl font-black text-white mb-2 font-heading tracking-tighter">1.5K</span>
          <span className="text-gray-500 font-black uppercase tracking-[0.4em] text-[10px]">Satisfied Clients</span>
        </div>
      </div>
    </div>
  </section>
);

export default Stats;