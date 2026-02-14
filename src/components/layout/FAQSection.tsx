import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '@/lib/constants';

const FAQSection = () => {
  const [activeTab, setActiveTab] = useState('1');

  return (
    <section className="py-40 bg-[#0f172a]">
      <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-24">
        <div>
          <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">KNOWLEDGE CENTER</span>
          <h2 className="text-5xl lg:text-7xl font-black text-white mb-10 font-heading tracking-tighter uppercase italic leading-[0.9]">Common <br /> Inquiries</h2>
          <p className="text-gray-400 mb-12 max-w-md leading-relaxed font-medium">
            Discover the science behind our detailing and mechanical restoration processes.
          </p>
          <button className="bg-primary text-dark font-black px-12 py-6 uppercase tracking-widest text-xs hover:bg-white transition-all shadow-3xl">Consult Our Experts</button>
        </div>

        <div className="space-y-6">
          {FAQS.map((faq) => (
            <div key={faq.id} className={`border transition-all duration-500 ${activeTab === faq.id ? 'border-primary bg-primary/5 shadow-3xl' : 'border-white/10 bg-white/5'} rounded-3xl overflow-hidden`}>
              <button
                onClick={() => setActiveTab(activeTab === faq.id ? '' : faq.id)}
                className="w-full p-8 flex justify-between items-center text-left hover:bg-white/5 transition-colors"
              >
                <span className={`text-lg font-black tracking-tighter uppercase italic transition-colors ${activeTab === faq.id ? 'text-primary' : 'text-white'}`}>{faq.question}</span>
                {activeTab === faq.id ? <Minus size={20} className="text-primary" /> : <Plus size={20} className="text-white" />}
              </button>
              {activeTab === faq.id && (
                <div className="px-8 pb-8 text-gray-400 text-sm leading-relaxed font-medium animate-fade-in">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;