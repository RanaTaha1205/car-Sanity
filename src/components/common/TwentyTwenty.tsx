
import React, { useState, useRef, useEffect } from 'react';
import { Text } from '@/components/ui/Typograph';

interface TwentyTwentyProps {
  beforeImage: string;
  afterImage: string;
}

const TwentyTwenty: React.FC<TwentyTwentyProps> = ({ beforeImage, afterImage }) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent | any) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const relativeX = x - rect.left;
    const percentage = Math.max(0, Math.min(100, (relativeX / rect.width) * 100));

    setPosition(percentage);
  };

  return (
    <div
      ref={containerRef}
      className="twentytwenty-container group w-full aspect-video rounded-[48px] overflow-hidden border-12 border-[#1e293b] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)] cursor-col-resize relative bg-dark"
      onMouseMove={(e) => {
        if (e.buttons === 1) handleMove(e);
      }}
      onMouseDown={(e) => handleMove(e)}
      onTouchMove={handleMove}
    >
      {/* Before Image (Bottom Layer) */}
      <img
        src={beforeImage}
        alt="Before restoration"
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none grayscale-[0.3]"
      />

      {/* After Image (Top Layer with dynamic clip) */}
      <div
        className="absolute inset-0 w-full h-full select-none pointer-events-none"
        style={{
          clipPath: `inset(0 ${100 - position}% 0 0)`,
          transition: 'clip-path 0.05s linear'
        }}
      >
        <img
          src={afterImage}
          alt="After restoration"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Center Divider & Stylized Handle */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-primary z-30 pointer-events-none shadow-[0_0_20px_rgba(249,191,41,0.5)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-primary rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center border-[6px] border-[#0f172a] group-hover:scale-110 transition-transform">
          <div className="flex gap-1.5">
            <div className="w-1 h-4 bg-dark rounded-full opacity-80"></div>
            <div className="w-1 h-4 bg-dark rounded-full opacity-80"></div>
            <div className="w-1 h-4 bg-dark rounded-full opacity-80"></div>
          </div>
        </div>
      </div>

      {/* Floating Status Badges */}
      <div className="absolute top-10 left-10 z-40">
        <div className="bg-dark/80 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/10 shadow-2xl">
          <Text className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-1">Status: Active</Text>
          <Text className="text-white text-xs font-bold uppercase tracking-widest">Showroom Analysis</Text>
        </div>
      </div>

      {/* Comparison Labels */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex items-center gap-12 pointer-events-none w-full px-20">
        <div className={`flex-1 text-left transition-opacity duration-500 ${position > 30 ? 'opacity-100' : 'opacity-0'}`}>
          <span className="bg-white/5 backdrop-blur-md px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.3em] border border-white/10 text-gray-400">Untreated</span>
        </div>
        <div className={`flex-1 text-right transition-opacity duration-500 ${position < 70 ? 'opacity-100' : 'opacity-0'}`}>
          <span className="bg-primary px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.3em] text-dark shadow-xl font-bold">Travice Precision</span>
        </div>
      </div>

      {/* Decorative Scanline Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-dark/20 to-transparent pointer-events-none z-20"></div>
    </div>
  );
};

export default TwentyTwenty;
