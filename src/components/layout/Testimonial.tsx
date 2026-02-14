
import React, { useState, useEffect, useCallback } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/constants';

const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const rotate = useCallback((direction: 'next' | 'prev') => {
    setIsFading(true);
    setTimeout(() => {
      if (direction === 'next') {
        setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
      } else {
        setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
      }
      setIsFading(false);
    }, 400); // Matches transition duration
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      rotate('next');
    }, 8000);
    return () => clearInterval(timer);
  }, [rotate]);

  const current = TESTIMONIALS[activeIndex];

  return (
    <section className="py-40 bg-[#1e293b] relative overflow-hidden">
      {/* Background Graphic Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-12 text-center mb-24 relative z-10">
        <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">VOICE OF QUALITY</span>
        <h2 className="text-5xl lg:text-7xl font-black text-white font-heading tracking-tighter uppercase italic leading-none">
          Client <span className="text-primary">Experiences</span>
        </h2>
      </div>

      <div className="container mx-auto px-6 lg:px-12 max-w-6xl relative z-10">
        <div className="relative">
          {/* Main Carousel Card */}
          <div
            className={`relative bg-[#0f172a] p-10 lg:p-24 rounded-[48px] lg:rounded-[64px] border border-white/5 flex flex-col lg:flex-row gap-16 items-center shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] transition-all duration-500 ease-in-out ${isFading ? 'opacity-0 scale-[0.98] translate-y-4' : 'opacity-100 scale-100 translate-y-0'
              }`}
          >
            <Quote size={160} className="absolute top-10 right-16 text-primary opacity-5 pointer-events-none rotate-12" />

            <div className="lg:w-2/3 relative">
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-primary text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-200 text-xl lg:text-3xl italic leading-relaxed mb-12 font-medium">
                "{current.quote}"
              </p>
              <div className="flex items-center gap-6">
                <div className="relative group">
                  <div className="absolute inset-0 bg-primary blur-md opacity-30 group-hover:opacity-50 transition-opacity rounded-2xl"></div>
                  <img
                    src={current.avatar}
                    className="relative w-16 h-16 lg:w-20 lg:h-20 rounded-2xl object-cover border-2 lg:border-4 border-primary shadow-2xl"
                    alt={current.name}
                  />
                </div>
                <div>
                  <h4 className="text-white font-black text-xl lg:text-2xl tracking-tighter uppercase italic">{current.name}</h4>
                  <span className="text-primary font-black text-[10px] lg:text-xs uppercase tracking-[0.3em] block mt-1">{current.role}</span>
                </div>
              </div>
            </div>

            <div className="lg:w-1/3 w-full">
              <div className="relative rounded-[32px] lg:rounded-[40px] overflow-hidden shadow-3xl border-4 lg:border-8 border-white/5 hover:rotate-1 transition-transform duration-500 group">
                <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent z-10"></div>
                <img
                  src={current.showcaseImage}
                  className="w-full h-72 lg:h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                  alt="Restored Vehicle Showcase"
                />
                <div className="absolute bottom-6 left-6 z-20">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-dark/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">Showroom Finish</span>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Navigation Buttons */}
          <div className="flex justify-center lg:justify-start items-center gap-8 mt-12 lg:ml-24">
            <button
              onClick={() => rotate('prev')}
              className="w-14 h-14 rounded-2xl bg-[#0f172a] border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-dark hover:scale-110 transition-all shadow-xl active:scale-95"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Page Indicators */}
            <div className="flex gap-4">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setIsFading(true);
                    setTimeout(() => {
                      setActiveIndex(idx);
                      setIsFading(false);
                    }, 400);
                  }}
                  className={`h-2 rounded-full transition-all duration-500 ${activeIndex === idx ? 'w-12 bg-primary' : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                />
              ))}
            </div>

            <button
              onClick={() => rotate('next')}
              className="w-14 h-14 rounded-2xl bg-[#0f172a] border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-dark hover:scale-110 transition-all shadow-xl active:scale-95"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
