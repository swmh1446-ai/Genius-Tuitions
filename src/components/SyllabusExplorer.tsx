import React, { useState } from 'react';
import { BookOpen, Check, HelpCircle, GraduationCap, ArrowRight, Star } from 'lucide-react';
import { SubjectInfo } from '../types';

const programData: SubjectInfo[] = [
  {
    id: 'math',
    name: 'Advanced Mathematics & Logic',
    category: 'higher',
    boards: ['CBSE', 'ICSE', 'Telangana State SSC'],
    description: 'We prioritize fundamental arithmetic intuition, formula analysis, and step-by-step logical proof derivation. Special mental calculation workshops are standard parts of the curriculum.',
    syllabus: [
      'Algebras & Quadratic Equations',
      'Euclidian & Coordinate Geometry',
      'Trigonometric Functions & Identities',
      'Calculus (Limits, Derivatives & Integrals for Classes 11-12)',
      'Probability, Permutations & Statistics',
      'Real Numbers & Vector Geometry'
    ],
    tutors: ['Senior Tutor Prasad Rao (M.Sc. Math, 14Y Exp)', 'Mrs. Anuradha S. (B.Ed, 10Y Mathematics Lead)'],
    iconName: 'math'
  },
  {
    id: 'physics',
    name: 'Conceptual Physics & Numericals',
    category: 'higher',
    boards: ['CBSE', 'ICSE', 'TS-Board'],
    description: 'Focus is completely on mental visualization of physics principles. We practice excessive numerical problems, vector mapping, and standard derivation processes.',
    syllabus: [
      'Classical Mechanics & Dynamics',
      'Thermodynamics & Kinetic Theory',
      'Optics & Wave Propagation',
      'Electromagnetism & Circuit Laws',
      'Atomic Physics & Modern Theories',
      'Fluid Dynamics & Gravitation'
    ],
    tutors: ['Dr. V. K. Sharma (PhD Physics, Ex-Professor)', 'Tutor Srinivas Murthy (M.Sc. Physics, 8Y Exp)'],
    iconName: 'physics'
  },
  {
    id: 'chemistry',
    name: 'Theoretical & Reaction Chemistry',
    category: 'secondary',
    boards: ['CBSE', 'ICSE', 'Telangana SSC'],
    description: 'Special emphasis on organic reaction mechanisms, structural equation balancing, periodic trends, and chemical bonding visualization techniques.',
    syllabus: [
      'Chemical Reactions & Balanced Equations',
      'Periodic Classification of Elements',
      'Organic Chemistry (Hydrocarbons & Functional Groups)',
      'Electrochemistry & Chemical Solutions',
      'Acids, Bases & Salts Diagnostics',
      'Metallurgical Principles & Extraction'
    ],
    tutors: ['Mrs. Radhika Nair (M.Sc. Organic Chemistry, Gold Medalist)', 'Dr. Farooq Ali (11Y Chemistry Coach)'],
    iconName: 'chemistry'
  },
  {
    id: 'biology',
    name: 'Biological Systems & Anatomical Arts',
    category: 'primary',
    boards: ['CBSE', 'State Syllabus'],
    description: 'Anatomical mapping, sketch-perfect labeling practice, cell organelles taxonomy, and systemic biological charts creation to excel in final exams.',
    syllabus: [
      'Cellular Architectures & Organelles',
      'Genetics & Hereditary Laws',
      'Human Physiology & Organ Systems',
      'Plant Nutrition & Respiration',
      'Ecology, Biodiversity & Resource Management',
      'Disease Classification & Immunity'
    ],
    tutors: ['Dr. Shalini Reddy (M.B.B.S, Consulting Biology Mentor)', 'Mrs. Syeda Fatima (7Y Life Sciences Teacher)'],
    iconName: 'biology'
  },
  {
    id: 'english',
    name: 'Modern English Syntax & Literature',
    category: 'primary',
    boards: ['CBSE', 'ICSE', 'TS-Board'],
    description: 'Correct syntax modeling, speech and voice transformations, comprehensive essays, reading analytical skills, and classical prose interpretation tutorials.',
    syllabus: [
      'Advanced Tense Structures & Modals',
      'Active & Passive Voice Formulations',
      'Creative Editorial & Essay Drafting',
      'Shakespeare Prose Study (ICSE-specific)',
      'Unseen Reading Interpretations',
      'Syntactical Analysis & Editing Exercises'
    ],
    tutors: ['Ms. Sarah Jenkins (BA Literature, Cambridge TEFL certified)', 'Mrs. K. Kavita (15Y Grammar Specialist)'],
    iconName: 'english'
  }
];

export default function SyllabusExplorer() {
  const [selectedSubject, setSelectedSubject] = useState<SubjectInfo>(programData[0]);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'primary' | 'secondary' | 'higher'>('all');

  const filteredPrograms = programData.filter(p => {
    if (categoryFilter === 'all') return true;
    return p.category === categoryFilter;
  });

  return (
    <section id="courses" className="py-16 bg-slate-100 border-b border-slate-200 text-slate-805">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-indigo-600 font-mono text-xs uppercase tracking-widest font-black block">Core Curriculum</span>
            <h2 className="font-sans font-black text-3xl sm:text-4xl text-indigo-950 mt-1 uppercase tracking-tight">Our Tuition Framework</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-2xl font-medium">
              We cover major educational boards with specialized focus on core academic excellence. Select subjects below to explore the detailed topics we cover.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-1.5 mt-6 md:mt-0 bg-white p-1.5 rounded border border-slate-200 shadow-sm">
            {[
              { id: 'all', label: 'All Subjects' },
              { id: 'primary', label: 'Middle School (6-8)' },
              { id: 'secondary', label: 'High School (9-10)' },
              { id: 'higher', label: 'Higher Sec (11-12)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setCategoryFilter(tab.id as any);
                  // Auto-select first in filtered list if current selection is filtered out
                  const filtered = programData.filter(p => tab.id === 'all' || p.category === tab.id);
                  if (filtered.length > 0 && !filtered.includes(selectedSubject)) {
                    setSelectedSubject(filtered[0]);
                  }
                }}
                className={`px-3 py-1.5 rounded text-xs font-bold transition-all uppercase tracking-wider ${
                  categoryFilter === tab.id
                    ? 'bg-indigo-600 text-white font-black'
                    : 'text-slate-500 hover:text-indigo-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Explorer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Program Selectors */}
          <div className="lg:col-span-4 space-y-3">
            {filteredPrograms.map((program) => (
              <div
                key={program.id}
                onClick={() => setSelectedSubject(program)}
                className={`p-4 rounded border cursor-pointer transition-all ${
                  selectedSubject.id === program.id
                    ? 'bg-white border-indigo-600 shadow-md ring-2 ring-indigo-50'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className={`font-sans font-bold text-sm ${
                    selectedSubject.id === program.id ? 'text-indigo-600' : 'text-slate-800'
                  }`}>
                    {program.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1 mt-2.5">
                  {program.boards.map((b, idx) => (
                    <span key={idx} className="bg-slate-50 px-2 py-0.5 rounded text-[9px] font-bold font-mono text-slate-550 text-slate-500 border border-slate-200">
                      {b}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-2 line-clamp-2">
                  {program.description}
                </p>
                <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100 text-[11px]">
                  <span className="text-slate-400 font-bold">Verified Tutors: {program.tutors.length}</span>
                  <span className={`font-extrabold uppercase tracking-wider text-[10px] ${
                    selectedSubject.id === program.id ? 'text-indigo-600' : 'text-slate-400'
                  }`}>Explore →</span>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Active Course Detail Board */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded shadow-sm overflow-hidden p-6 relative">
            <div className="absolute top-0 right-0 p-3 opacity-5 select-none pointer-events-none">
              <BookOpen className="h-44 w-44 text-indigo-600" />
            </div>

            {/* Title / Identity block */}
            <div className="border-b border-slate-100 pb-5 mb-5">
              <div className="flex flex-wrap gap-1.5 items-center">
                <span className="bg-indigo-55 bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded text-[10px] font-bold font-mono uppercase tracking-wider border border-indigo-100">
                  {selectedSubject.category === 'primary' ? 'Middle School' : selectedSubject.category === 'secondary' ? 'High School' : 'Senior Secondary'}
                </span>
                <span className="bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded text-[10px] font-bold font-mono uppercase tracking-wider border border-emerald-100">
                  Strict Syllabus Compliance Check
                </span>
              </div>
              <h3 className="font-heading font-black text-xl sm:text-2xl text-indigo-950 mt-2 uppercase tracking-tight">
                {selectedSubject.name}
              </h3>
              <p className="text-sm text-slate-500 mt-2.5 leading-relaxed font-medium">
                {selectedSubject.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              
              {/* Syllabus Breakdown */}
              <div>
                <span className="text-[10px] text-slate-400 font-bold font-mono uppercase tracking-widest block mb-3">
                  CORE CURRICULUM TOPICS
                </span>
                <ul className="space-y-2">
                  {selectedSubject.syllabus.map((topic, i) => (
                    <li key={i} className="flex items-start space-x-2 text-xs text-slate-600 font-medium">
                      <div className="bg-indigo-50 p-1 rounded text-indigo-600 mt-0.5 flex-shrink-0 border border-indigo-100">
                        <Check className="h-3 w-3 text-indigo-650" />
                      </div>
                      <span className="leading-tight mt-0.5">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tutors, Standards & Board Info */}
              <div className="space-y-5">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold font-mono uppercase tracking-widest block mb-3">
                    ASSIGNED GENIUS TUTORS
                  </span>
                  <div className="space-y-2.5">
                    {selectedSubject.tutors.map((tutor, i) => (
                      <div key={i} className="bg-slate-50 border border-slate-200 p-2.5 rounded flex items-center space-x-2.5 shadow-sm">
                        <div className="bg-indigo-50 p-1.5 rounded border border-indigo-100 text-indigo-600">
                          <GraduationCap className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-800 leading-none">{tutor}</p>
                          <span className="text-[9px] text-indigo-600 block font-bold font-mono mt-1">Expert Academic Staff</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Learning Material Note */}
                <div className="bg-indigo-50/40 p-3.5 rounded border border-indigo-100 relative overflow-hidden">
                  <div className="flex items-start space-x-2.5">
                    <BookOpen className="h-4.5 w-4.5 text-indigo-650 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-indigo-900 uppercase">Interactive Assignment Kits</h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                        Syllabus books, precise revision guides, and intensive chapter practice modules are hand-delivered and worked on during classes to guarantee absolute focus on analytical steps.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Footer info banner */}
            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-550 font-medium">
                <span>Educational boards supported: <strong className="text-indigo-900 font-black">{selectedSubject.boards.join(', ')}</strong></span>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center space-x-1.5 text-xs text-indigo-600 font-black uppercase tracking-wider hover:text-indigo-700"
              >
                <span>Request Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
