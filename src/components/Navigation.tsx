import React, { useState } from 'react';
import { GraduationCap, Phone, Menu, X } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Courses & Syllabus' },
    { id: 'reviews', label: 'Testimonials' },
    { id: 'contact', label: 'Inquiry Center' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 text-slate-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand in Geometric Balance */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md shadow-indigo-200">
              G
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-indigo-950 uppercase italic block leading-none">
                Genius Tuitions
              </span>
              <span className="text-[10px] tracking-widest text-slate-400 font-semibold uppercase block mt-1">
                Hyderabad • Est. 2018
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1 items-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-2 rounded text-sm font-bold transition-all uppercase tracking-wider ${
                  activeTab === item.id
                    ? 'text-indigo-600 bg-indigo-50 border-b-2 border-indigo-600 font-black'
                    : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Contact Details & CTA actions */}
          <div className="hidden lg:flex items-center space-x-5">
            <div className="flex flex-col items-end">
              <span className="text-[9px] uppercase tracking-widest text-slate-400 font-extrabold block">Direct Enrollment</span>
              <a href="tel:07799881205" className="text-base font-black text-indigo-600 tracking-tighter hover:underline">
                07799 881200
              </a>
            </div>

            <button
              onClick={() => setActiveTab('contact')}
              className="px-5 py-2 bg-indigo-600 text-white font-bold text-xs rounded shadow-md shadow-indigo-200 uppercase tracking-widest hover:bg-indigo-500 transition-all select-none hover:translate-y-[-1px]"
            >
              Inquire Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-100 focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 py-3 px-4 space-y-2 animate-fadeIn shadow-lg">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded text-sm font-bold uppercase block tracking-wider ${
                activeTab === item.id
                  ? 'bg-indigo-50 text-indigo-600 border-l-4 border-indigo-600'
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-100 flex flex-col space-y-2">
            <a
              href="tel:07799881205"
              className="w-full flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded text-xs uppercase tracking-widest shadow-sm"
            >
              <Phone className="h-4 w-4" />
              <span>Call: 07799 881200</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
