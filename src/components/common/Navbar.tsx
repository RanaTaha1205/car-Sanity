'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  MapPin,
  Phone,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  Search,
  X,
  Menu
} from 'lucide-react';

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed w-full z-50 transition-all duration-500 ${scrolled
        ? 'bg-[#0f172a] shadow-[0_10px_30px_rgba(0,0,0,0.5)] py-3'
        : 'bg-transparent py-5'
        }`}
    >
      {/* Top Bar */}
      <div
        className={`hidden lg:flex justify-between items-center px-10 mb-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${scrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-auto opacity-100'
          }`}
      >
        <div className="flex gap-8">
          <span className="flex items-center gap-2 group cursor-pointer">
            <MapPin size={12} className="text-primary group-hover:scale-125 transition-transform" />
            99 Roving St., Big City
          </span>
          <span className="flex items-center gap-2 group cursor-pointer">
            <Phone size={12} className="text-primary group-hover:scale-125 transition-transform" />
            +123-456-7890
          </span>
        </div>

        <div className="flex items-center gap-8">
          <span className="text-primary">Exclusive: 25% Off Detailing</span>
          <span className="flex items-center gap-2">
            <Clock size={12} className="text-primary" />
            08:00AM - 06:00PM
          </span>
          <div className="flex gap-4 ml-4">
            <Facebook size={12} className="hover:text-primary cursor-pointer transition-colors" />
            <Instagram size={12} className="hover:text-primary cursor-pointer transition-colors" />
            <Youtube size={12} className="hover:text-primary cursor-pointer transition-colors" />
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="flex justify-between items-center px-6 lg:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
            <span className="text-dark font-black text-xl">T</span>
          </div>
          <span className="text-3xl font-black tracking-tighter text-white uppercase italic group-hover:text-primary transition-colors">
            Travice
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-12">
          <Link
            href="/"
            className={`${pathname === '/' ? 'text-primary' : 'text-white'
              } hover:text-primary font-black text-xs uppercase tracking-widest transition-colors`}
          >
            Home
          </Link>

          <Link
            href="/#about"
            className="text-white hover:text-primary font-black text-xs uppercase tracking-widest transition-colors"
          >
            About
          </Link>

          <Link
            href="/#services"
            className="text-white hover:text-primary font-black text-xs uppercase tracking-widest transition-colors"
          >
            Services
          </Link>

          <Link
            href="/contact"
            className={`${pathname === '/contact' ? 'text-primary' : 'text-white'
              } hover:text-primary font-black text-xs uppercase tracking-widest transition-colors`}
          >
            Contact
          </Link>

          <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-white/10 cursor-pointer transition-all">
            <Search size={18} />
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden w-12 h-12 flex items-center justify-center bg-white/5 rounded-xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 bg-[#0f172a]/95 backdrop-blur-xl z-50 transition-all duration-500 ${isOpen
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-full pointer-events-none'
          }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-10">
          <button
            className="absolute top-10 right-10"
            onClick={() => setIsOpen(false)}
          >
            <X size={32} />
          </button>

          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className={`text-4xl font-black ${pathname === '/' ? 'text-primary' : 'text-white'
              } uppercase`}
          >
            Home
          </Link>

          <Link
            href="/#about"
            onClick={() => setIsOpen(false)}
            className="text-4xl font-black text-white uppercase"
          >
            About
          </Link>

          <Link
            href="/#services"
            onClick={() => setIsOpen(false)}
            className="text-4xl font-black text-white uppercase"
          >
            Services
          </Link>

          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className={`text-4xl font-black ${pathname === '/contact' ? 'text-primary' : 'text-white'
              } uppercase`}
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
