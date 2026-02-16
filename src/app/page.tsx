'use client';

import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Timer, 
  MapPin, 
  Calendar, 
  Trophy, 
  Users, 
  ArrowRight, 
  CheckCircle2,
  Zap
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- Components ---

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-nav py-4 px-6 md:px-12 flex justify-between items-center">
      <div className="text-2xl font-black tracking-tighter italic">
        WEEK<span className="text-accent">RUN</span>JKT
      </div>
      <div className="hidden md:flex space-x-8 font-bold text-sm uppercase tracking-widest">
        <a href="#info" className="hover:text-accent transition-colors">Info</a>
        <a href="#guests" className="hover:text-accent transition-colors">Guests</a>
        <a href="#prizes" className="hover:text-accent transition-colors">Prizes</a>
        <a href="#register" className="hover:text-accent transition-colors">Register</a>
      </div>
      <button className="bg-accent text-deep-black px-6 py-2 font-black uppercase text-xs skew-x-[-12deg] hover:bg-white transition-all">
        <span className="inline-block skew-x-[12deg]">Join Now</span>
      </button>
    </nav>
  );
};

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 45, hours: 12, minutes: 30, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        return prev; // Simplified for demo
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex space-x-4 md:space-x-8 mt-8">
      {[
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Mins', value: timeLeft.minutes },
        { label: 'Secs', value: timeLeft.seconds },
      ].map((item, i) => (
        <div key={i} className="text-center">
          <div className="text-4xl md:text-6xl font-black text-accent">{String(item.value).padStart(2, '0')}</div>
          <div className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-50">{item.label}</div>
        </div>
      ))}
    </div>
  );
};

const SponsorMarquee = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    gsap.to(".marquee-content", {
      xPercent: -50,
      repeat: -1,
      duration: 20,
      ease: "none",
    });
  }, []);

  const logos = ["NIKE", "ADIDAS", "PUMA", "GARMIN", "REDBULL", "MIZUNO", "ASICS", "OAKLEY"];

  return (
    <div className="py-20 bg-asphalt overflow-hidden border-y border-white/5">
      <div className="marquee-container" ref={marqueeRef}>
        <div className="marquee-content inline-flex space-x-20">
          {[...logos, ...logos].map((logo, i) => (
            <span key={i} className="text-4xl md:text-6xl font-black opacity-20 hover:opacity-100 transition-opacity cursor-default">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero Text Reveal
    const chars = headlineRef.current?.querySelectorAll('.char');
    if (chars) {
      gsap.fromTo(chars, 
        { y: 100, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.05, 
          duration: 1, 
          ease: "power4.out",
          delay: 0.5 
        }
      );
    }

    // Scroll Scrub - Motion Lines
    gsap.to(".motion-line", {
      x: 500,
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1
      }
    });

    // Categories Reveal
    gsap.from(".category-card", {
      y: 50,
      opacity: 0,
      stagger: 0.2,
      duration: 0.8,
      scrollTrigger: {
        trigger: "#info",
        start: "top 80%",
      }
    });

  }, []);

  const splitText = (text: string) => {
    return text.split('').map((char, i) => (
      <span key={i} className="char inline-block">{char === ' ' ? '\u00A0' : char}</span>
    ));
  };

  return (
    <main className="relative min-h-screen bg-deep-black overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex flex-col justify-center items-center px-6 text-center overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className="motion-line absolute h-[2px] bg-accent w-full" 
              style={{ top: `${20 + i * 15}%`, left: '-20%', transform: 'rotate(-5deg)' }}
            />
          ))}
        </div>

        <div className="z-10">
          <p className="text-accent font-black tracking-[0.4em] uppercase text-sm mb-4">Jakarta • Feb 16, 2026</p>
          <h1 
            ref={headlineRef}
            className="text-6xl md:text-9xl font-black italic tracking-tighter uppercase"
          >
            <span className="block leading-[1.1] reveal-text">{splitText("CONQUER")}</span>
            <span className="block leading-[1.1] text-primary reveal-text">{splitText("JAKARTA")}</span>
            <span className="block leading-[1.1] reveal-text">{splitText("STREETS")}</span>
          </h1>
          
          <div className="mt-12 flex flex-col items-center">
            <button className="btn-pulsate bg-accent text-deep-black px-12 py-5 text-xl font-black uppercase italic skew-x-[-12deg] group flex items-center space-x-4">
              <span className="inline-block skew-x-[12deg]">Daftar Sekarang</span>
              <ArrowRight className="skew-x-[12deg] group-hover:translate-x-2 transition-transform" />
            </button>
            <Countdown />
          </div>
        </div>

        <div className="absolute bottom-10 animate-bounce opacity-50">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center py-2">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Event Info */}
      <section id="info" className="py-32 px-6 md:px-24 bg-white text-deep-black">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl md:text-7xl font-black italic uppercase leading-none mb-8">
              THE <span className="text-primary">URBAN</span> <br /> CIRCUIT
            </h2>
            <p className="text-xl opacity-70 mb-12 font-medium">
              Race through the heart of the capital. From the skyscrapers of Sudirman to the iconic GBK Senayan. This isn't just a run, it's a takeover.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="p-4 bg-primary text-white rounded-xl"><MapPin /></div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs opacity-50">Location</h4>
                  <p className="font-black text-xl italic">GBK Senayan, Jakarta</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="p-4 bg-primary text-white rounded-xl"><Calendar /></div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs opacity-50">Date & Time</h4>
                  <p className="font-black text-xl italic">16 Feb 2026 • 05:00 AM WIB</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {[
              { cat: "5K", label: "Fun Run", color: "bg-asphalt" },
              { cat: "10K", label: "Professional", color: "bg-primary" },
              { cat: "21K", label: "Half Marathon", color: "bg-accent", textColor: "text-deep-black" }
            ].map((item, i) => (
              <div key={i} className={`category-card p-10 rounded-2xl ${item.color} ${item.textColor || 'text-white'} relative overflow-hidden group`}>
                <div className="absolute -right-4 -bottom-4 text-9xl font-black opacity-10 group-hover:scale-110 transition-transform">
                  {item.cat}
                </div>
                <h3 className="text-4xl font-black italic">{item.cat}</h3>
                <p className="font-bold opacity-80 uppercase tracking-widest text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Guests */}
      <section id="guests" className="py-32 bg-deep-black">
        <div className="px-6 md:px-24 mb-20">
          <h2 className="text-5xl md:text-7xl font-black italic uppercase text-center">Elite <span className="text-accent">Squad</span></h2>
        </div>
        
        <div className="flex overflow-x-auto pb-20 px-6 md:px-24 space-x-8 no-scrollbar">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="min-w-[300px] md:min-w-[400px] aspect-[3/4] bg-asphalt rounded-3xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10" />
              <div className="absolute bottom-8 left-8 z-20">
                <p className="text-accent font-black italic text-2xl uppercase">Runner 0{i}</p>
                <p className="text-white/50 font-bold uppercase tracking-widest text-xs mb-4">Guest Athlete</p>
                <div className="hidden group-hover:flex space-x-4 items-center">
                  <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg">
                    <p className="text-[10px] uppercase font-bold opacity-50">Avg Pace</p>
                    <p className="font-black text-white italic">4'20"/km</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg">
                    <p className="text-[10px] uppercase font-bold opacity-50">Best Time</p>
                    <p className="font-black text-white italic">01:32:00</p>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                 <Users size={80} className="opacity-20 text-white" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Prizes */}
      <section id="prizes" className="py-32 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none text-[20rem] font-black italic whitespace-nowrap select-none -translate-y-1/2">
          PRIZE POOL PRIZE POOL
        </div>
        <div className="relative z-10 px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-black italic uppercase mb-4">The Podium Awaits</h2>
          <div className="text-7xl md:text-9xl font-black italic tracking-tighter mb-12">
            IDR 100.000.000
          </div>
          
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { pos: "2ND", prize: "20M", icon: <Trophy size={40} className="text-slate-300" /> },
              { pos: "1ST", prize: "50M", icon: <Trophy size={60} className="text-accent" />, scale: "md:scale-125" },
              { pos: "3RD", prize: "10M", icon: <Trophy size={40} className="text-orange-400" /> }
            ].map((item, i) => (
              <div key={i} className={`bg-deep-black p-12 rounded-3xl flex flex-col items-center justify-center ${item.scale || ''}`}>
                {item.icon}
                <h3 className="text-3xl font-black italic mt-4">{item.pos}</h3>
                <p className="text-5xl font-black text-accent italic">IDR {item.prize}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SponsorMarquee />

      {/* Registration / Pricing */}
      <section id="register" className="py-32 px-6 md:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-5xl md:text-7xl font-black italic uppercase leading-none">SECURE YOUR <br /><span className="text-primary">STARTING</span> SLOT</h2>
              <p className="mt-6 text-xl text-white/50 font-medium italic">Urgent: 85% Slots are filled. Register before Feb 1, 2026.</p>
            </div>
            <div className="bg-accent text-deep-black px-6 py-3 rounded-full font-black italic flex items-center space-x-2 animate-pulse">
              <Zap size={20} fill="currentColor" />
              <span>SLOTS RUNNING OUT</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              { name: "Early Bird", price: "350K", desc: "Available until Dec 31, 2025", active: false },
              { name: "Normal Price", price: "550K", desc: "Includes Premium Jersey & Medal", active: true }
            ].map((item, i) => (
              <div key={i} className={`p-12 rounded-3xl border-2 transition-all group ${item.active ? 'border-accent bg-accent text-deep-black' : 'border-white/10 bg-asphalt'}`}>
                <h3 className="text-2xl font-black italic uppercase mb-2">{item.name}</h3>
                <div className="text-7xl font-black italic mb-6">IDR {item.price}</div>
                <p className={`font-bold uppercase tracking-widest text-xs mb-10 ${item.active ? 'opacity-70' : 'opacity-40'}`}>{item.desc}</p>
                
                <ul className="space-y-4 mb-12">
                  {["Finisher Medal", "Jersey E-Certificate", "Running Kit", "Refreshments"].map((feat, j) => (
                    <li key={j} className="flex items-center space-x-3 font-bold">
                      <CheckCircle2 size={18} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-5 rounded-xl font-black uppercase italic skew-x-[-6deg] transition-all ${item.active ? 'bg-deep-black text-white group-hover:scale-105' : 'bg-white/10 hover:bg-white/20'}`}>
                  Register for 10K / 21K
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 md:px-24 border-t border-white/5 bg-deep-black">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div>
            <div className="text-3xl font-black tracking-tighter italic mb-4">
              WEEK<span className="text-accent">RUN</span>JKT
            </div>
            <p className="text-white/40 max-w-sm font-medium">
              The ultimate urban running experience in the heart of Jakarta. Empowering runners since 2020.
            </p>
          </div>
          
          <div className="flex space-x-12">
            <div>
              <h5 className="font-black uppercase text-xs tracking-widest text-accent mb-6">Socials</h5>
              <div className="space-y-4 font-bold italic uppercase">
                <a href="#" className="block hover:text-accent transition-colors text-sm">Instagram</a>
                <a href="#" className="block hover:text-accent transition-colors text-sm">Twitter/X</a>
                <a href="#" className="block hover:text-accent transition-colors text-sm">TikTok</a>
              </div>
            </div>
            <div>
              <h5 className="font-black uppercase text-xs tracking-widest text-accent mb-6">Support</h5>
              <div className="space-y-4 font-bold italic uppercase">
                <a href="#" className="block hover:text-accent transition-colors text-sm">FAQ</a>
                <a href="#" className="block hover:text-accent transition-colors text-sm">Contact</a>
                <a href="#" className="block hover:text-accent transition-colors text-sm">Terms</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-10 border-t border-white/5 text-[10px] uppercase tracking-widest font-black opacity-30 text-center">
          © 2026 WeekRunJKT Series. All Rights Reserved. Managed by UrbanSports.
        </div>
      </footer>
    </main>
  );
}
