import React from 'react';
import { Star, MapPin, BookOpen, Clock, Lightbulb, Award } from 'lucide-react';

interface HeroProps {
  onExploreSyllabus: () => void;
  onInquireNow: () => void;
}

export default function Hero({ onExploreSyllabus, onInquireNow }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-50 text-slate-900 pt-12 pb-16 lg:pt-20 lg:pb-28 border-b border-slate-200">
      
      {/* Background Grid Pattern of Geometric Balance */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-70"></div>
      
      {/* High-contrast geometric accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50/60 rounded-full blur-3xl z-0 pointer-events-none"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Top Rating & Trust Badges */}
            <div className="flex flex-wrap gap-2.5 items-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-101 bg-yellow-100 text-yellow-800 rounded-full text-xs font-black uppercase tracking-wider shadow-sm">
                <span>★ 4.8 Rating</span>
                <span className="opacity-30">|</span>
                <span>66 Verified Reviews</span>
              </div>
              
              <div className="inline-flex items-center space-x-1.5 bg-indigo-50 border border-indigo-200 text-indigo-800 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-indigo-600"></span>
                </span>
                <span>Admissions Open 2026-2027</span>
              </div>
            </div>

            {/* Main Bold Headline - Precision Geometric Style */}
            <h1 className="font-sans font-black text-5xl sm:text-6xl lg:text-[76px] leading-[0.9] text-indigo-950 tracking-tighter uppercase">
              Precision <br />
              <span className="text-indigo-600">Learning</span> <br />
              Framework.
            </h1>

            {/* Sub-headline */}
            <p className="text-slate-500 text-lg max-w-xl leading-relaxed font-medium">
              Specialized coaching for primary and secondary education. At <strong className="text-indigo-900 font-bold">Genius Tuitions</strong>, we provide meticulous, conceptual instruction coupled with dedicated mentorship to help students secure top-tier marks.
            </p>

            {/* Highlighted Trust Panels in Geometric Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              
              <div className="bg-white border border-slate-200 p-5 rounded shadow-sm hover:shadow transition-shadow">
                <div className="inline-flex items-center gap-1.5 text-xs text-indigo-600 font-black italic uppercase mb-2">
                  <Award className="h-4 w-4 text-amber-500" />
                  <span>★ GOLD TRUST</span>
                </div>
                <h4 className="font-bold text-slate-800 text-sm">Top-Tier Local Prestige</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Highly recommended coaching services around Venkatadri Nagar and greater New Malakpet.
                </p>
              </div>

              <div className="bg-white border border-slate-200 p-5 rounded shadow-sm hover:shadow transition-shadow">
                <div className="inline-flex items-center gap-1.5 text-xs text-indigo-600 font-black uppercase mb-2">
                  <Lightbulb className="h-4 w-4 text-indigo-600" />
                  <span>OUR ACADEMIC SPECIALITY</span>
                </div>
                <h4 className="font-bold text-slate-800 text-sm">Concept-Focused Syllabus</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Advanced step-by-step logic, conceptual physics numericals, chemical reactions balance, and grammar.
                </p>
              </div>

            </div>

            {/* CTA Actions */}
            <div className="flex flex-wrap gap-3 pt-4">
              <button
                onClick={onInquireNow}
                className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded shadow-lg shadow-indigo-100 uppercase tracking-widest transition-all select-none hover:translate-y-[-1px] cursor-pointer"
              >
                <span>Inquire Now</span>
              </button>
              
              <button
                onClick={onExploreSyllabus}
                className="px-6 py-3.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold text-sm rounded shadow-sm uppercase tracking-widest transition-all cursor-pointer"
              >
                <span>Explore Syllabus</span>
              </button>
            </div>

          </div>

          {/* Hero Right Visual Column - Dashboard Representation */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[400px] lg:max-w-none">
              
              {/* Outer shadow card stack effect */}
              <div className="absolute inset-x-2 -bottom-2 h-10 bg-slate-200 rounded border border-slate-350 shadow z-0"></div>
              
              {/* Secure Dashboard Representation */}
              <div className="relative z-10 bg-white border border-slate-200 rounded shadow-lg p-6 select-none">
                
                {/* Simulated Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                  <div className="flex items-center space-x-1.5">
                    <span className="h-3 w-3 rounded-full bg-slate-300"></span>
                    <span className="h-3 w-3 rounded-full bg-slate-200"></span>
                    <span className="h-3 w-3 rounded-full bg-slate-100"></span>
                  </div>
                  <span className="text-[10px] font-mono tracking-widest font-black text-slate-400">HYD_GENIUS_PORTAL</span>
                </div>

                {/* Main Security Graphics */}
                <div className="space-y-4">
                  
                  {/* Status Indicator Panel */}
                  <div className="bg-slate-50 p-4 rounded border border-slate-200 relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-slate-400 font-bold font-mono tracking-wider">ACADEMIC HUB</span>
                      <span className="text-[10px] text-indigo-700 font-black font-mono bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
                        EST. 2018
                      </span>
                    </div>
                    
                    <div className="text-xl font-black text-indigo-950 uppercase tracking-tight flex items-center space-x-2 mt-2">
                      <BookOpen className="h-5.5 w-5.5 text-indigo-650" />
                      <span>Genius Academy</span>
                    </div>
                    
                    <p className="text-[10px] text-slate-550 font-sans mt-2 leading-relaxed font-semibold">
                      • CAMPUS: Venkatadri Nagar Colony, Malakpet<br />
                      • SUBJECTS: Math, Physics, Chemistry, Biology, English<br />
                      • BOARD CURRICULUMS: CBSE, ICSE, SSC State
                    </p>
                  </div>

                  {/* Dynamic Information Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 p-3 rounded border border-slate-200">
                      <span className="text-[9px] text-slate-400 uppercase block font-bold font-mono">Core Experience</span>
                      <strong className="text-base font-black text-indigo-950 block mt-0.5">15+ Years</strong>
                      <span className="text-[9px] text-indigo-600 font-black uppercase">Expert Mentorship</span>
                    </div>
                    <div className="bg-slate-50 p-3 rounded border border-slate-200">
                      <span className="text-[9px] text-slate-400 uppercase block font-bold font-mono">Branch Guard</span>
                      <strong className="text-base font-black text-indigo-950 block mt-0.5">HYDERABAD</strong>
                      <span className="text-[9px] text-slate-500 block">Venkatadri Colony</span>
                    </div>
                  </div>

                  {/* Batch Schedule */}
                  <div className="bg-stone-900 p-4 rounded border border-amber-700/30 font-mono text-[11px] text-stone-250 space-y-2 block shadow-inner">
                    <div className="flex items-center space-x-1.5 text-amber-400 text-[10px] uppercase font-black tracking-wider border-b border-stone-800 pb-1.5 mb-2">
                      <Clock className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                      <span>ACADEMY BATCH SCHEDULES</span>
                    </div>
                    <div className="space-y-1.5">
                      <p className="flex items-center gap-2 text-stone-300 font-bold">
                        <span className="text-amber-500 text-xs">✓</span>
                        <span>Batch A: Mon - Sat (4:00 PM - 6:00 PM)</span>
                      </p>
                      <p className="flex items-center gap-2 text-stone-300 font-bold">
                        <span className="text-amber-500 text-xs">✓</span>
                        <span>Batch B: Mon - Sat (6:30 PM - 8:30 PM)</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase tracking-wider text-[9px] mt-2 pt-2 border-t border-stone-800/60 leading-none">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span>Admissions: Limited Seats Remaining</span>
                    </div>
                  </div>

                  {/* Quick Address Map info tag */}
                  <div className="flex items-center space-x-2 text-xs text-slate-400 pt-1">
                    <MapPin className="h-3.5 w-3.5 text-indigo-600 flex-shrink-0" />
                    <span className="font-medium text-slate-500 truncate">Venkatadri Nagar Colony, New Malakpet, Hyd</span>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
