"use client"

import React, { useState, useEffect, useRef } from 'react';
import {
  Bot,
  Sparkles,
  Settings,
  Send,
  Calendar
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const Chatbot = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: 'Hello! I am your Travice Assistant. How can I help you today? You can ask about our services, business hours, or book an appointment right here!' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatInstance = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const initChat = () => {
    if (!chatInstance.current) {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      chatInstance.current = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are the official AI Assistant for 'Travice', the world's most premium car detailing and repair studio. 

          CORE KNOWLEDGE:
          - Services: Premium Exterior/Interior Detailing, Precision Paint Correction, Engine Diagnostics, Electrical Repair, Suspension & Brakes.
          - Hours: Monday - Saturday: 8 AM - 6 PM. Sunday: 8 AM - 3 PM.
          - Location: 99 Roving St., Big City.

          THE 5-STEP APPOINTMENT FLOW:
          1. INQUIRY: When the user asks to book, prompt for their preferred Day and Time.
          2. AVAILABILITY CHECK: 
             - We are FULLY BOOKED every Saturday after 12 PM and all day Sunday.
             - If they pick an unavailable slot, politely say: "I apologize, but we are currently fully committed during that time. May I suggest next Monday at 9:00 AM or Tuesday at 2:00 PM instead?"
          3. DATA COLLECTION: Request their Phone Number and Email Address.
          4. THE SUMMARY (CRITICAL): Once all data is collected, present a formal "APPOINTMENT SUMMARY" card format using Markdown:
             **APPOINTMENT SUMMARY**
             * **Date:** [Day]
             * **Time:** [Time]
             * **Phone:** [Phone]
             * **Email:** [Email]
             
             "Does this look correct? Please type **CONFIRM** to finalize."
          5. FINALIZATION: Only after confirmation, give a warm closing: "Perfect! Your appointment is finalized. A confirmation is on its way to your inbox. See you at Travice!"

          TONE: Sophisticated, helpful, and concise. Use car-related terminology like "precision," "revitalize," and "showroom finish."`,
        }
      });
    }
    return chatInstance.current;
  };

  const handleSendMessage = async (text: string = input) => {
    if (!text.trim()) return;

    const userMessage = { role: 'user' as const, text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const chat = initChat();
      const result = await chat.sendMessage({ message: text });
      const botResponse = result.text || "I'm sorry, I'm having trouble connecting right now. Please try again or call us at +123-456-7890.";
      setMessages(prev => [...prev, { role: 'model', text: botResponse }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Service temporarily interrupted. Please contact our support team directly at +123-456-7890." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickAction = (action: string) => {
    let msg = "";
    if (action === 'about') msg = "What premium services do you offer?";
    if (action === 'hours') msg = "When are you open?";
    if (action === 'book') msg = "I'd like to book an appointment.";
    handleSendMessage(msg);
  };

  return (
    <div className="bg-[#0f172a] rounded-3xl overflow-hidden border border-white/10 flex flex-col h-[650px] shadow-[0_20px_50px_rgba(0,0,0,0.4)] relative group/chat">
      <div className={`absolute inset-0 bg-primary/5 transition-opacity duration-1000 pointer-events-none ${isTyping ? 'opacity-100' : 'opacity-0'}`}></div>
      <div className="bg-[#1e293b] p-5 border-b border-white/5 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <div className={`relative w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-700 ${isTyping ? 'bg-white rotate-12 shadow-[0_0_20px_rgba(255,255,255,0.3)]' : 'bg-primary'}`}>
            {isTyping ? <Sparkles size={24} className="text-dark animate-pulse" /> : <Bot size={24} className="text-dark" />}
            <div className={`absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-4 border-[#1e293b] ${isTyping ? 'animate-ping' : ''}`}></div>
          </div>
          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-wider">Travice Concierge</h4>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${isTyping ? 'text-primary' : 'text-gray-400'}`}>
                {isTyping ? 'Analyzing Request...' : 'Ready to Assist'}
              </span>
            </div>
          </div>
        </div>
        <div className="p-2 bg-white/5 rounded-lg text-gray-400 cursor-pointer hover:bg-white/10 transition-colors">
          <Settings size={18} />
        </div>
      </div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar z-10 bg-gradient-to-b from-transparent to-[#0f172a]">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
            {msg.role === 'model' && (
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                <Bot size={14} className="text-primary" />
              </div>
            )}
            <div className={`max-w-[80%] p-5 rounded-2xl text-sm leading-relaxed whitespace-pre-line shadow-lg transition-all ${msg.role === 'user'
              ? 'bg-primary text-dark font-bold rounded-tr-none'
              : 'bg-[#1e293b] text-gray-200 border border-white/5 rounded-tl-none font-medium'
              }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start animate-pulse">
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
              <Sparkles size={14} className="text-primary animate-spin" />
            </div>
            <div className="bg-[#1e293b] px-6 py-4 rounded-2xl rounded-tl-none border border-white/5 flex items-center gap-4 shadow-xl">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-duration:0.8s]"></span>
                <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 bg-primary/30 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.4s]"></span>
              </div>
              <span className="text-[11px] text-gray-500 font-black uppercase tracking-[0.2em]">Crafting Response</span>
            </div>
          </div>
        )}
      </div>
      <div className="p-6 border-t border-white/5 space-y-4 bg-[#1e293b]/40 backdrop-blur-xl z-10">
        {!isTyping && messages.length < 15 && (
          <div className="flex flex-wrap gap-2">
            <button onClick={() => quickAction('about')} className="text-[10px] font-black uppercase tracking-widest bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-xl border border-white/10 transition-all hover:-translate-y-0.5">Explore Services</button>
            <button onClick={() => quickAction('hours')} className="text-[10px] font-black uppercase tracking-widest bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-xl border border-white/10 transition-all hover:-translate-y-0.5">Studio Hours</button>
            <button onClick={() => quickAction('book')} className="text-[10px] font-black uppercase tracking-widest bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2 rounded-xl border border-primary/20 transition-all hover:-translate-y-0.5 flex items-center gap-2">
              <Calendar size={12} /> Book Session
            </button>
          </div>
        )}
        <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isTyping ? "Processing your inquiry..." : "Send a message..."}
            disabled={isTyping}
            className="w-full bg-[#0f172a] text-white p-5 pr-14 rounded-2xl text-sm border border-white/5 focus:ring-2 focus:ring-primary focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-inner font-medium placeholder:text-gray-600"
          />
          <button type="submit" disabled={isTyping || !input.trim()} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-dark hover:scale-105 active:scale-95 disabled:bg-gray-700 disabled:text-gray-500 transition-all shadow-lg">
            <Send size={18} />
          </button>
        </form>
        <p className="text-[9px] text-center text-gray-600 font-bold uppercase tracking-[0.3em]">Powered by Travice Intelligence</p>
      </div>
    </div>
  );
};

export default Chatbot;