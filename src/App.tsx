import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import SyllabusExplorer from './components/SyllabusExplorer';
import Reviews from './components/Reviews';
import InquiryForm from './components/InquiryForm';
import MapLocation from './components/MapLocation';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  // Smooth scroll helper for dynamic navigation
  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      // Small delay if component is being active-switched
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-500/20 selection:text-indigo-900">
      
      {/* Navigation Header */}
      <Navigation 
        activeTab={activeTab} 
        setActiveTab={scrollToSection} 
      />

      {/* Main Container */}
      <main className="relative">
        
        {/* Animated ambient backdrop nodes (Purely aesthetic vector glowing dots) */}
        <div className="absolute top-[18vh] left-[5vw] w-72 h-72 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-[85vh] right-[5vw] w-96 h-96 bg-sky-500/4 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-[180vh] left-[10vw] w-80 h-80 bg-indigo-600/3 rounded-full blur-3xl pointer-events-none"></div>

        {/* Hero Section */}
        <div id="home">
          <Hero 
            onExploreSyllabus={() => scrollToSection('courses')} 
            onInquireNow={() => scrollToSection('contact')} 
          />
        </div>

        {/* Syllabus Curriculums Section */}
        <SyllabusExplorer />

        {/* Parents/Students reviews aggregate */}
        <Reviews />

        {/* Dynamic inquiry submission terminal */}
        <InquiryForm />

        {/* Map Physical location finder */}
        <MapLocation />

      </main>

      {/* Campus Footer */}
      <Footer />

    </div>
  );
}
