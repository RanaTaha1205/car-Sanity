import React from 'react';

const PromoBanner = () => (
  <section className="relative py-32 mx-6 lg:mx-20 -mb-24 z-10 rounded-[64px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)]">
    <div className="absolute inset-0">
      <img src="https://images.unsplash.com/photo-1493238555826-5304c1afdf95?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover scale-110" alt="Banner" />
      <div className="absolute inset-0 bg-[#0f172a]/80 backdrop-blur-sm"></div>
    </div>
    <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
      <h2 className="text-5xl lg:text-[80px] font-black text-white mb-10 font-heading leading-[0.9] uppercase tracking-tighter italic">
        Elite <span className="text-primary">25% Discount</span> <br /> Available Today
      </h2>
      <button className="bg-primary text-dark font-black px-14 py-7 uppercase tracking-widest text-xs hover:bg-white transition-all shadow-3xl hover:shadow-primary/40">
        Secure Your Booking
      </button>
    </div>
  </section>
);

export default PromoBanner;