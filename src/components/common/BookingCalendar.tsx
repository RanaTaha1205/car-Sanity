"use client"
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

const BookingCalendar = () => {
  const [selectedDate, setSelectedDate] = useState<number | null>(15);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const slots = [
    { time: '09:00 AM', status: 'available' },
    { time: '10:30 AM', status: 'busy' },
    { time: '01:00 PM', status: 'available' },
    { time: '02:30 PM', status: 'available' },
    { time: '04:00 PM', status: 'busy' },
    { time: '05:30 PM', status: 'available' },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row gap-10">

        {/* Date Selector */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-black uppercase italic tracking-tighter">July 2024</h3>
            <div className="flex gap-2">
              <button className="p-2 bg-white/5 rounded-lg hover:bg-primary hover:text-dark transition-all"><ChevronLeft size={16} /></button>
              <button className="p-2 bg-white/5 rounded-lg hover:bg-primary hover:text-dark transition-all"><ChevronRight size={16} /></button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={i} className="text-center text-[10px] font-black text-gray-600 mb-2">{d}</div>
            ))}
            {days.map((day, i) => (
              <button
                key={i}
                onClick={() => setSelectedDate(day)}
                className={`aspect-square flex items-center justify-center rounded-xl text-xs font-bold transition-all ${selectedDate === day
                  ? 'bg-primary text-dark shadow-lg scale-110'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Time Slots */}
        <div className="w-full md:w-64">
          <h3 className="text-white font-black uppercase italic tracking-tighter mb-6">Available Slots</h3>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-3">
            {slots.map((slot, i) => (
              <button
                key={i}
                disabled={slot.status === 'busy'}
                onClick={() => setSelectedSlot(slot.time)}
                className={`p-4 rounded-2xl text-xs font-black uppercase tracking-widest border transition-all flex items-center justify-between ${slot.status === 'busy'
                  ? 'bg-transparent border-white/5 text-gray-700 cursor-not-allowed line-through'
                  : selectedSlot === slot.time
                    ? 'bg-primary border-primary text-dark shadow-xl'
                    : 'bg-[#0f172a] border-white/5 text-white hover:border-primary/50'
                  }`}
              >
                {slot.time}
                {selectedSlot === slot.time && <Check size={14} />}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-white/5 rounded-full border border-white/10"></div>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-800 rounded-full"></div>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Booked</span>
          </div>
        </div>
        <button
          disabled={!selectedDate || !selectedSlot}
          className="w-full sm:w-auto bg-primary text-dark font-black px-10 py-4 uppercase tracking-widest text-xs hover:bg-white transition-all shadow-3xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Confirm Date & Time
        </button>
      </div>
    </div>
  );
};

export default BookingCalendar;
