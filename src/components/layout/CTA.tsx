import { ArrowRight } from 'lucide-react'
import React from 'react'

export default function CTA() {
    return (
        <section className="py-40 bg-[#1e293b]">
            <div className="container mx-auto px-6 lg:px-12 text-center">
                <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">GET IN TOUCH</span>
                <h2 className="text-5xl lg:text-8xl font-black text-white mb-12 font-heading tracking-tighter uppercase italic leading-none">
                    Ready to <span className="text-primary">Revitalize</span> <br /> Your Drive?
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto mb-16 text-xl font-medium leading-relaxed">
                    Visit our dedicated contact and booking page to speak with our AI concierge, view available slots, or send us a direct inquiry.
                </p>
                <button
                    className="bg-primary text-dark font-black px-16 py-8 uppercase tracking-widest text-xs hover:bg-white transition-all shadow-3xl flex items-center gap-6 mx-auto group"
                >
                    Visit Contact Center <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                </button>
            </div>
        </section>
    )
}
