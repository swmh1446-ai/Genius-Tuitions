import React, { useState, useEffect } from 'react';
import { Mail, Phone, Book, Send, Clock, UserCheck, Check, Sparkles } from 'lucide-react';

interface Inquiry {
  id: string;
  name: string;
  phone: string;
  studentClass: string;
  message: string;
  date: string;
}

export default function InquiryForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [studentClass, setStudentClass] = useState('Class 10 (CBSE)');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [allInquiries, setAllInquiries] = useState<Inquiry[]>([]);

  // Load inquiries from localStorage safely on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('genius_tuition_inquiries');
      if (stored) {
        setAllInquiries(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Local storage lookup bypassed safely");
    }
  }, []);

  const escapeString = (str: string): string => {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) {
      return;
    }

    const secureName = escapeString(name);
    const securePhone = escapeString(phone);
    const secureClass = escapeString(studentClass);
    const secureMessage = escapeString(message || 'Requesting contact callback.');

    const newInquiry: Inquiry = {
      id: Math.random().toString(36).substr(2, 9),
      name: secureName,
      phone: securePhone,
      studentClass: secureClass,
      message: secureMessage,
      date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [newInquiry, ...allInquiries].slice(0, 5); // keep max 5 local for preview
    setAllInquiries(updated);

    try {
      localStorage.setItem('genius_tuition_inquiries', JSON.stringify(updated));
    } catch (err) {
      console.warn("Storage failed - isolated gracefully");
    }

    // Reset input fields
    setName('');
    setPhone('');
    setMessage('');
    setSubmitted(true);

    // Timeout back to state
    setTimeout(() => {
      setSubmitted(false);
    }, 4500);
  };

  return (
    <section id="contact" className="py-16 bg-slate-50 border-b border-slate-200 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Information and Specialties Overview */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-indigo-650 text-indigo-600 font-mono text-xs uppercase tracking-widest font-black block">Direct Inquiry</span>
              <h2 className="font-sans font-black text-3xl text-indigo-950 mt-1 uppercase tracking-tight">Let's Connect</h2>
              <p className="text-slate-500 font-medium text-sm mt-3 leading-relaxed">
                Send us a callback request or ask a question directly. Our academic coordinator will call you back shortly to coordinate schedules and batch availability.
              </p>
            </div>

            {/* Quick Contact Specs */}
            <div className="bg-white p-4 rounded border border-slate-200 space-y-3.5 shadow-sm">
              <div className="flex items-center space-x-3 text-slate-705 text-sm">
                <div className="bg-indigo-50 p-2 rounded border border-indigo-100 text-indigo-700">
                  <Phone className="h-4 w-4 text-indigo-600" />
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 block uppercase font-mono font-bold tracking-wider">Contact Line</span>
                  <a href="tel:07799881200" className="hover:text-indigo-600 font-bold text-slate-800">07799 881200</a>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-slate-705 text-sm">
                <div className="bg-indigo-50 p-2 rounded border border-indigo-100 text-indigo-700">
                  <Mail className="h-4 w-4 text-indigo-600" />
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 block uppercase font-mono font-bold tracking-wider">Administration Email</span>
                  <span className="text-slate-800 font-bold">admissions@geniustuitions.com</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-slate-705 text-sm">
                <div className="bg-indigo-50 p-2 rounded border border-indigo-100 text-indigo-700">
                  <Clock className="h-4 w-4 text-indigo-600" />
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 block uppercase font-mono font-bold tracking-wider">Tuition Timings</span>
                  <span className="text-slate-800 font-bold">Mon - Sat: 4:00 PM - 8:30 PM</span>
                </div>
              </div>
            </div>

            {/* Core Academic Credentials panel */}
            <div className="bg-indigo-900 text-white p-5 rounded border border-indigo-950 shadow">
              <div className="flex justify-between items-center border-b border-indigo-855 border-indigo-800 pb-2 mb-3.5">
                <span className="text-[10px] text-indigo-200 font-black uppercase tracking-widest flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  GENIUS ACADEMY EDGE
                </span>
                <span className="bg-indigo-800 text-indigo-100 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold">LIMITED ADMISSIONS</span>
              </div>
              <ul className="space-y-2 text-xs text-indigo-100 font-medium">
                <li className="flex items-start gap-1.5">
                  <span className="text-amber-400">•</span>
                  <span><strong>Small Batches:</strong> Strict limit of 8-10 students for personal conceptual attention.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-amber-400">•</span>
                  <span><strong>Assessment Engine:</strong> In-depth mock tests on Sunday mornings for CBSE, ICSE & TS SSC boards.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-amber-400">•</span>
                  <span><strong>Continuous Tracking:</strong> Weekly progress updates shared transparently with parents.</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Right Column: Interactive Form and success feedback */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded p-6 shadow-md relative">
            
            {/* Form Title Banner */}
            <div className="mb-6 flex justify-between items-center border-b border-slate-100 pb-4">
              <div>
                <h4 className="font-heading font-black text-lg text-indigo-950 uppercase tracking-tight">Callback request</h4>
                <p className="text-slate-500 text-xs mt-1 font-medium">Submit your details below to register an inquiry session.</p>
              </div>
              <span className="bg-indigo-50 text-indigo-805 text-indigo-700 text-[10px] uppercase tracking-wider border border-indigo-100 font-bold py-1 px-2.5 rounded flex items-center gap-1">
                <span>Admissions 2026-27</span>
              </span>
            </div>

            {/* Success notification */}
            {submitted ? (
              <div className="p-5 bg-emerald-50 border border-emerald-200 rounded text-emerald-800 text-xs space-y-2 mb-4">
                <div className="flex items-start space-x-2.5">
                  <Check className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="font-black text-emerald-900 uppercase tracking-wide">Callback Request Registered</h5>
                    <p className="text-emerald-750 mt-1 leading-relaxed font-semibold">
                      Your inquiry has been stored successfully. Tutor Prasad Rao will callback shortly to discuss your student's requirement.
                    </p>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Inquiry Input Forms */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-450 font-mono font-bold uppercase block mb-1.5">
                    Parent / Student Name:
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={50}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter parent name..."
                    className="w-full bg-white border border-slate-200 rounded px-4 py-3 text-xs text-slate-800 font-semibold focus:outline-none focus:border-indigo-600 shadow-inner"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-slate-450 font-mono font-bold uppercase block mb-1.5">
                    Active Mobile Number:
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={15}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 07799 881200"
                    className="w-full bg-white border border-slate-200 rounded px-4 py-3 text-xs text-slate-800 font-semibold focus:outline-none focus:border-indigo-600 shadow-inner"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-455 text-slate-400 font-mono font-bold uppercase block mb-1.5">
                  Class & Syllabus Board:
                </label>
                <select
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-xs text-slate-750 font-bold focus:outline-none focus:border-indigo-600 shadow-sm"
                >
                  <option value="Class 10 (CBSE)">Class 10 - CBSE (Math, Science, English)</option>
                  <option value="Class 10 (ICSE)">Class 10 - ICSE (Literature & Reaction Sci)</option>
                  <option value="Class 9 (CBSE)">Class 9 - CBSE Program</option>
                  <option value="Class 6-8 (Middle School)">Classes 6-8 - Foundations course</option>
                  <option value="Class 11-12 (Calculus / Physics)">Class 11-12 - Advanced Math & Dynamics</option>
                  <option value="Other Board / Standard">Other syllabus requests</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-slate-450 font-mono font-bold uppercase block mb-1.5">
                  Your Inquiry / Specific Needs:
                </label>
                <textarea
                  required
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about schedules, fees, tutor assignment guidelines..."
                  className="w-full h-24 bg-white border border-slate-200 rounded p-4 text-xs text-slate-800 focus:outline-none focus:border-indigo-600 placeholder:text-slate-400 block resize-none shadow-inner"
                />
              </div>

              <button
                type="submit"
                disabled={!name.trim() || !phone.trim()}
                className="w-full inline-flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 disabled:text-slate-400 text-white py-3.5 rounded text-xs uppercase tracking-widest font-black transition-all shadow select-none cursor-pointer"
              >
                <Send className="h-4 w-4 text-white" />
                <span>Request Callback & Admission Details</span>
              </button>

            </form>

            {/* List of successfully registered inquiries */}
            {allInquiries.length > 0 && (
              <div className="mt-8 border-t border-slate-100 pt-6">
                <span className="text-[10px] text-slate-400 uppercase font-mono block mb-3.5 tracking-wider font-extrabold">
                  YOUR REGISTERED CALLBACK REQUESTS:
                </span>
                <div className="space-y-2 max-h-40 overflow-y-auto block">
                  {allInquiries.map((inq) => (
                    <div key={inq.id} className="bg-slate-50 border border-slate-200 p-3 rounded text-xs space-y-1 block shadow-sm">
                      <div className="flex justify-between items-center text-indigo-950 font-black mb-1">
                        <span className="flex items-center gap-1 text-[11px] text-indigo-950 font-bold">
                          <UserCheck className="h-3.5 w-3.5 text-indigo-600" />
                          {inq.name} ({inq.studentClass})
                        </span>
                        <span className="text-[9px] text-slate-400 font-bold font-mono text-right">{inq.date}</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500 border-b border-slate-100 pb-1 mb-1 leading-normal">
                        <span>Callback contact: <strong className="text-slate-700">{inq.phone}</strong></span>
                        <span className="text-emerald-700 font-bold text-right text-[9.5px]">✓ SAVED LOCALLY</span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug font-mono italic select-text font-semibold">
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
