import React from 'react';
import { MapPin, Phone, Facebook, Instagram, Youtube } from 'lucide-react';
import Chatbot from '../common/Chatbot';

const Contact = () => (
  <section id="contact" className="pt-64 pb-40 bg-[#1e293b]">
    <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-24">
      <div>
        <h3 className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6">INTELLIGENT CONCIERGE</h3>
        <p className="text-gray-400 mb-12 max-sm leading-relaxed font-medium">Interact with our AI Assistant to explore studio options or finalize your reservation instantly.</p>
        <Chatbot />
      </div>

      <div className="lg:pt-20">
        <h3 className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6">DIRECT LIAISON</h3>
        <h2 className="text-5xl lg:text-7xl font-black text-white mb-10 font-heading tracking-tighter uppercase italic leading-[0.9]">Connect With <br /> Our Studio</h2>
        <p className="text-gray-400 mb-14 max-w-md leading-relaxed font-medium">Our master technicians are also available for private consultations and bespoke detailing project management.</p>

        <div className="grid sm:grid-cols-2 gap-10 mb-16">
          <div className="group">
            <h4 className="text-white font-black mb-6 uppercase tracking-[0.2em] text-[10px] border-l-4 border-primary pl-4 group-hover:pl-6 transition-all">Studio Address</h4>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">99 Roving St., Big City, PKU 2345</p>
            <p className="text-primary font-black mt-3 hover:underline cursor-pointer uppercase tracking-widest text-[10px]">Concierge@Travice.Com</p>
          </div>
          <div className="group">
            <h4 className="text-white font-black mb-6 uppercase tracking-[0.2em] text-[10px] border-l-4 border-primary pl-4 group-hover:pl-6 transition-all">Direct Contact</h4>
            <p className="text-gray-400 text-sm leading-relaxed font-black text-xl tracking-tighter">+123-456-7890</p>
            <div className="flex gap-4 mt-6">
              <div className="w-12 h-12 bg-[#0f172a] rounded-xl flex items-center justify-center hover:bg-primary hover:text-dark transition-all cursor-pointer shadow-xl border border-white/5"><Facebook size={20} /></div>
              <div className="w-12 h-12 bg-[#0f172a] rounded-xl flex items-center justify-center hover:bg-primary hover:text-dark transition-all cursor-pointer shadow-xl border border-white/5"><Instagram size={20} /></div>
              <div className="w-12 h-12 bg-[#0f172a] rounded-xl flex items-center justify-center hover:bg-primary hover:text-dark transition-all cursor-pointer shadow-xl border border-white/5"><Youtube size={20} /></div>
            </div>
          </div>
        </div>

        <div className="h-96 w-full rounded-[48px] overflow-hidden shadow-3xl border-8 border-white/5 group relative">
          <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.835434509374!2d-122.41941548468249!3d37.77492957975945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1653555555555!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            className="grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;