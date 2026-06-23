import React from 'react';
import { GraduationCap, ArrowUpCircle } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-50 text-slate-500 text-xs py-10 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Core elements */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2.5">
            <div className="bg-indigo-50 p-1.5 rounded text-indigo-700 border border-indigo-200 shadow-sm animate-pulse-subtle">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="font-sans font-black text-sm text-indigo-950 block uppercase tracking-tight">Genius Tuitions</span>
              <span className="text-[10px] text-slate-400 font-bold font-mono block">Venkatadri Nagar Colony, Hyderabad</span>
            </div>
          </div>

          <p className="text-center md:text-right max-w-md text-[11px] text-slate-500 leading-normal font-medium">
            Conceptual middle, secondary & senior secondary coaching since 2018. Focused on giving each student individual logical mentorship.
          </p>
        </div>

        {/* Copyrights and Back to top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200 text-[10px] text-slate-400 font-mono font-bold">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span>© {new Date().getFullYear()} Genius Tuitions. All Rights Reserved.</span>
            <span className="text-slate-200">|</span>
            <span className="text-indigo-600">Affiliated to State Board, CBSE & ICSE Curriculums</span>
          </div>

          <button
            onClick={handleScrollTop}
            className="flex items-center space-x-1.5 hover:text-indigo-600 transition-all cursor-pointer"
          >
            <span>Scroll To Top</span>
            <ArrowUpCircle className="h-4 w-4 text-indigo-600" />
          </button>
        </div>

      </div>
    </footer>
  );
}
