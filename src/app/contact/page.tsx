
import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import BookingCalendar from '@/components/common/BookingCalendar';
import ContactForm from '@/components/common/ContactForm';
import Chatbot from '@/components/common/Chatbot';

const ContactPage = () => {
    return (
        <div className="min-h-screen bg-[#0f172a] pb-40">
            {/* Header */}
            <div className="relative py-32 bg-[#1e293b]/50 overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="bg" />
                </div>
                <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
                    <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px] mb-6 block">CONTACT CENTER</span>
                    <h1 className="text-6xl lg:text-8xl font-black text-white font-heading tracking-tighter uppercase italic">
                        Let's <span className="text-primary">Connect</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto mt-8 text-xl font-medium leading-relaxed">
                        From rapid AI-assisted bookings to direct technical consultations, we are here to ensure your vehicle receives the world-class care it deserves.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 lg:px-12 -mt-16 relative z-20">
                <div className="grid lg:grid-cols-3 gap-10">

                    {/* Main Content Column */}
                    <div className="lg:col-span-2 space-y-12">

                        {/* Booking Calendar Section */}
                        <div className="bg-[#1e293b] p-10 rounded-[40px] border border-white/5 shadow-3xl">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center">
                                    <Clock className="text-primary" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">Live Availability</h2>
                                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Real-time Service Slots</p>
                                </div>
                            </div>
                            <BookingCalendar />
                        </div>

                        {/* Direct Inquiry Form */}
                        <div className="bg-[#1e293b] p-10 rounded-[40px] border border-white/5 shadow-3xl">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center">
                                    <Mail className="text-primary" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">Direct Inquiry</h2>
                                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">For Bespoke Detailing Packages</p>
                                </div>
                            </div>
                            <ContactForm />
                        </div>
                    </div>

                    {/* Sidebar Column */}
                    <div className="space-y-10">
                        {/* Chatbot Integrated */}
                        <div className="sticky top-32">
                            <div className="mb-6">
                                <h3 className="text-white font-black uppercase tracking-widest text-xs mb-2">AI CONCIERGE</h3>
                                <p className="text-gray-500 text-xs font-medium">Instant answers & automated booking flow.</p>
                            </div>
                            <Chatbot />
                        </div>

                        {/* Info Cards */}
                        <div className="space-y-6">
                            <div className="bg-white/5 p-8 rounded-3xl border border-white/5 group hover:bg-primary/10 transition-colors">
                                <MapPin className="text-primary mb-4" />
                                <h4 className="text-white font-black text-lg mb-2 uppercase italic tracking-tighter">Studio HQ</h4>
                                <p className="text-gray-500 text-sm font-medium">99 Roving St., Big City, <br /> PKU 2345, Global District</p>
                            </div>
                            <div className="bg-white/5 p-8 rounded-3xl border border-white/5 group hover:bg-primary/10 transition-colors">
                                <Phone className="text-primary mb-4" />
                                <h4 className="text-white font-black text-lg mb-2 uppercase italic tracking-tighter">Emergency Line</h4>
                                <p className="text-gray-500 text-sm font-medium">+123-456-7890</p>
                                <p className="text-primary text-[10px] font-black mt-2 uppercase">24/7 SUPPORT ACTIVE</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ContactPage;
