import React from 'react';
import { Zap, Settings, UserCheck } from 'lucide-react';

const WhyChooseUs = () => (
  <section className="py-40 bg-[#0f172a]">
    <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-24 items-center">
      <div className="grid grid-cols-2 gap-6 relative">
        <div className="space-y-6">
          <img src="https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=600" className="w-full rounded-[32px] h-80 object-cover shadow-3xl hover:scale-[1.02] transition-transform" alt="Service 1" />
          <img src="https://images.unsplash.com/photo-1599256621730-535171e28e50?auto=format&fit=crop&q=80&w=600" className="w-full rounded-[32px] h-64 object-cover shadow-3xl hover:scale-[1.02] transition-transform" alt="Service 2" />
        </div>
        <div className="space-y-6 pt-16">
          <img src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&q=80&w=600" className="w-full rounded-[32px] h-64 object-cover shadow-3xl hover:scale-[1.02] transition-transform" alt="Service 3" />
          <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600" className="w-full rounded-[32px] h-80 object-cover shadow-3xl hover:scale-[1.02] transition-transform" alt="Service 4" />
        </div>
      </div>

      <div>
        <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">WHY TRAVICE?</span>
        <h2 className="text-5xl lg:text-7xl font-black text-white mb-10 font-heading leading-[1.1] tracking-tighter uppercase italic">
          Unleash The <br /> Showroom <span className="text-primary">Glow</span>
        </h2>
        <p className="text-gray-400 mb-14 text-lg leading-relaxed font-medium">
          We treat every vehicle as a unique asset. Our obsessive attention to micro-details and commitment to chemical purity is what sets us apart from ordinary workshops.
        </p>

        <div className="space-y-12">
          <div className="flex gap-8 group">
            <div className="w-16 h-16 bg-[#1e293b] rounded-2xl flex-shrink-0 flex items-center justify-center border border-white/5 group-hover:border-primary transition-all duration-500 shadow-xl group-hover:shadow-primary/20">
              <Zap className="text-primary" size={32} />
            </div>
            <div>
              <h4 className="text-white font-black text-xl mb-3 uppercase italic tracking-tighter">Elite Expertise</h4>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">Technicians certified in supercar aerodynamics and advanced polymer protection systems.</p>
            </div>
          </div>
          <div className="flex gap-8 group">
            <div className="w-16 h-16 bg-[#1e293b] rounded-2xl flex-shrink-0 flex items-center justify-center border border-white/5 group-hover:border-primary transition-all duration-500 shadow-xl group-hover:shadow-primary/20">
              <Settings className="text-primary" size={32} />
            </div>
            <div>
              <h4 className="text-white font-black text-xl mb-3 uppercase italic tracking-tighter">Microscopic Focus</h4>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">No surface is too small. We provide a surgical level of thoroughness that defines "Concierge" care.</p>
            </div>
          </div>
          <div className="flex gap-8 group">
            <div className="w-16 h-16 bg-[#1e293b] rounded-2xl flex-shrink-0 flex items-center justify-center border border-white/5 group-hover:border-primary transition-all duration-500 shadow-xl group-hover:shadow-primary/20">
              <UserCheck className="text-primary" size={32} />
            </div>
            <div>
              <h4 className="text-white font-black text-xl mb-3 uppercase italic tracking-tighter">100% Assurance</h4>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">Your absolute satisfaction is our baseline. Every project includes a full quality audit guarantee.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default WhyChooseUs;