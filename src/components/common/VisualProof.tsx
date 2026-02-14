import TwentyTwenty from './TwentyTwenty'
import { ShieldCheck, Zap } from 'lucide-react'

export default function VisualProof() {
    return (
        <section className="py-56 bg-[#0f172a] relative overflow-hidden">
            {/* Abstract Background Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="grid lg:grid-cols-12 gap-24 items-center">

                    <div className="lg:col-span-5">
                        <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px] mb-8 block flex items-center gap-4">
                            <div className="w-12 h-1 bg-primary"></div> VISUAL PROOF
                        </span>
                        <h2 className="text-6xl lg:text-[85px] font-black text-white font-heading tracking-tighter leading-[0.85] uppercase italic mb-10">
                            Witness The <br />
                            <span className="text-primary">Extreme</span> <br />
                            Restoration
                        </h2>
                        <p className="text-gray-400 mb-12 text-xl font-medium leading-relaxed max-w-xl">
                            We don't just wash cars; we perform molecular-level surface restoration. Our technicians spend over 40 hours on single projects to achieve these results.
                        </p>

                        <div className="grid grid-cols-2 gap-8 mb-16">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <ShieldCheck className="text-primary" size={20} />
                                    <span className="text-white font-black text-[10px] uppercase tracking-widest">Surface Armor</span>
                                </div>
                                <p className="text-gray-500 text-xs font-medium">9H Hardness ceramic coating applied after precision correction.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Zap className="text-primary" size={20} />
                                    <span className="text-white font-black text-[10px] uppercase tracking-widest">Paint Revival</span>
                                </div>
                                <p className="text-gray-500 text-xs font-medium">Removing deep swirls and oxidation to reveal factory-fresh pigment.</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-8">
                            <button
                                className="bg-primary text-dark font-black px-12 py-6 uppercase tracking-widest text-xs hover:bg-white transition-all shadow-[0_25px_50px_-12px_rgba(249,191,41,0.3)]"
                            >
                                Book My Transformation
                            </button>
                            <div className="hidden sm:block">
                                <p className="text-white font-black text-lg tracking-tighter italic uppercase">100% Guaranteed</p>
                                <p className="text-gray-500 text-[9px] font-black uppercase tracking-widest">Satisfaction Assurance</p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7 relative">
                        <div className="absolute -top-10 -right-10 w-40 h-40 border-r-4 border-t-4 border-primary opacity-20 pointer-events-none"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 border-l-4 border-b-4 border-primary opacity-20 pointer-events-none"></div>

                        <TwentyTwenty
                            beforeImage="https://images.unsplash.com/photo-1597404294360-feedbee04005?auto=format&fit=crop&q=80&w=1200"
                            afterImage="https://images.unsplash.com/photo-1605515298946-d062f2e9da53?auto=format&fit=crop&q=80&w=1200"
                        />

                        <div className="mt-12 flex items-center justify-center gap-6">
                            <div className="w-12 h-1 bg-white/5"></div>
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.5em] text-center">Slide to reveal the showroom finish</p>
                            <div className="w-12 h-1 bg-white/5"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
