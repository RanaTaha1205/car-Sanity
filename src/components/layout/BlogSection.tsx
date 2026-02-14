import React from 'react';
import { Clock, Search, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/constants';

const BlogSection = () => (
  <section className="py-40 bg-[#0f172a]">
    <div className="container mx-auto px-6 lg:px-12">
      <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-10">
        <div>
          <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">STUDIO INSIGHTS</span>
          <h2 className="text-5xl lg:text-7xl font-black text-white font-heading tracking-tighter leading-[0.9] uppercase italic">
            Automotive <br /> Intelligence
          </h2>
        </div>
        <div className="text-right">
          <p className="text-gray-400 max-w-sm mb-8 leading-relaxed font-medium">Technical analysis and professional detailing secrets from our master technicians.</p>
          <button className="bg-primary text-dark font-black px-12 py-5 uppercase tracking-widest text-xs flex items-center gap-4 hover:bg-white transition-all shadow-3xl">Journal <ArrowRight size={20} /></button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {BLOG_POSTS.map((post) => (
          <div key={post.id} className="group bg-[#1e293b] rounded-[48px] overflow-hidden border border-white/5 flex flex-col sm:flex-row transition-all hover:shadow-3xl hover:border-primary/20">
            <div className="sm:w-1/2 overflow-hidden h-72 sm:h-auto">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
            </div>
            <div className="sm:w-1/2 p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-6">
                  <span className="flex items-center gap-2"><Clock size={14} className="text-primary" /> {post.date}</span>
                  <span className="flex items-center gap-2 uppercase">{post.category}</span>
                </div>
                <h3 className="text-2xl font-black text-white mb-6 group-hover:text-primary transition-colors leading-tight tracking-tighter uppercase italic">{post.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8 font-medium line-clamp-3">{post.excerpt}</p>
              </div>
              <a href="#" className="text-white font-black text-[10px] uppercase tracking-[0.3em] flex items-center gap-4 group-hover:gap-6 transition-all">Read More <ArrowRight size={18} className="text-primary" /></a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default BlogSection;