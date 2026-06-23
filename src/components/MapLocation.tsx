import React, { useState } from 'react';
import { 
  MapPin, 
  Compass, 
  Copy, 
  Check, 
  ExternalLink, 
  Train, 
  ZoomIn, 
  ZoomOut, 
  Search, 
  Map as MapIcon, 
  Layers, 
  Info, 
  Star,
  Phone,
  Navigation,
  HelpCircle,
  X
} from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useAdvancedMarkerRef } from '@vis.gl/react-google-maps';

// Read the Google Maps Platform API key from environment
const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

// Center coordinates of Genius Tuitions in Venkatadri Nagar Colony, New Malakpet, Hyderabad
const CENTER_COORDS = { lat: 17.3775, lng: 78.5042 };

export default function MapLocation() {
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState("Genius Tuitions, Venkatadri Nagar Colony");
  const [mapType, setMapType] = useState<'map' | 'satellite' | 'terrain'>('map');
  const [zoomLevel, setZoomLevel] = useState(15);
  const [infoOpen, setInfoOpen] = useState(true);
  const [showApiHelper, setShowApiHelper] = useState(false);
  const [showSearchFeedback, setShowSearchFeedback] = useState(false);

  const addressText = "16-2-742/E, Venkatadri Nagar Colony, Asmanghad, New Malakpet, Hyderabad, Telangana 500036";

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(addressText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSearchFeedback(true);
    setTimeout(() => setShowSearchFeedback(false), 3000);
  };

  // Render a live map when a key is provided
  const renderLiveGoogleMap = () => {
    return (
      <APIProvider apiKey={API_KEY} version="weekly">
        <div className="relative h-96 w-full rounded-lg overflow-hidden border border-slate-300 shadow-inner">
          <Map
            defaultCenter={CENTER_COORDS}
            defaultZoom={zoomLevel}
            mapId="DEMO_MAP_ID"
            mapTypeId={mapType === 'map' ? 'roadmap' : mapType === 'satellite' ? 'satellite' : 'terrain'}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            style={{ width: '100%', height: '100%' }}
            zoomControl={false}
          >
            <LiveMarkerWithWindow />
          </Map>

          {/* Floating UI controls inside the Live Map */}
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-200 shadow-md text-[10px] font-mono text-indigo-900 font-bold flex items-center gap-1.5 z-10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>LIVE GOOGLE MAPS CONNECTION ESTABLISHED</span>
          </div>

          {/* Map Layer Switcher & Zoom Controls inside Live Map */}
          <div className="absolute bottom-3 right-3 flex flex-col gap-2 z-10">
            <div className="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <button 
                onClick={() => setZoomLevel(prev => Math.min(prev + 1, 20))}
                className="p-2.5 hover:bg-slate-50 border-b border-slate-100 text-slate-700 transition"
                title="Zoom In"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button 
                onClick={() => setZoomLevel(prev => Math.max(prev - 1, 10))}
                className="p-2.5 hover:bg-slate-50 text-slate-700 transition"
                title="Zoom Out"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-white rounded-lg shadow-md border border-slate-200 p-1 flex gap-1">
              <button 
                onClick={() => setMapType('map')}
                className={`px-2 py-1 text-[10px] font-bold rounded transition ${mapType === 'map' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                Map
              </button>
              <button 
                onClick={() => setMapType('satellite')}
                className={`px-2 py-1 text-[10px] font-bold rounded transition ${mapType === 'satellite' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                Satellite
              </button>
            </div>
          </div>
        </div>
      </APIProvider>
    );
  };

  // Fallback simulator component with beautiful Google Maps styling
  const renderGoogleMapSimulator = () => {
    // Math coordinates for scale emulation depending on zoom level
    const gridScale = Math.pow(1.2, zoomLevel - 15);

    return (
      <div className="relative h-96 w-full bg-slate-100 rounded-lg overflow-hidden border border-slate-300 shadow-inner select-none">
        {/* Dynamic map background based on type */}
        <div className={`absolute inset-0 transition-all duration-300 ${
          mapType === 'map' 
            ? 'bg-[#e5e9f0]' 
            : mapType === 'satellite' 
            ? 'bg-[#15231c]' 
            : 'bg-[#d8ddde]'
        }`} />

        {/* Grid lines simulating streets */}
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: mapType === 'map' 
            ? 'radial-gradient(circle, #b1b9c9 1px, transparent 1.5px)' 
            : 'radial-gradient(circle, #3a5448 1px, transparent 1.5px)',
          backgroundSize: `${30 * gridScale}px ${30 * gridScale}px`
        }} />

        {/* Custom drawn Simulated Roads & Highways */}
        <svg className="absolute inset-0 h-full w-full z-10 transition-transform duration-300" style={{
          transform: `scale(${gridScale})`,
          transformOrigin: '250px 180px'
        }}>
          {/* Musi River / Water body simulation */}
          <path 
            d="M 0 30 Q 150 15, 280 40 T 500 20 L 500 0 L 0 0 Z" 
            fill={mapType === 'map' ? '#a5c9f3' : mapType === 'satellite' ? '#0b162d' : '#9bbdec'} 
            opacity={mapType === 'map' ? '0.8' : '0.4'}
          />

          {/* Main Highway Express Road */}
          <path 
            d="M 0 80 Q 200 90, 500 70" 
            stroke={mapType === 'map' ? '#fff' : mapType === 'satellite' ? '#5E6B5A' : '#fefefe'} 
            strokeWidth="10" 
            fill="none" 
          />
          <path 
            d="M 0 80 Q 200 90, 500 70" 
            stroke="#ffcf4d" 
            strokeWidth="1" 
            strokeDasharray="4 4" 
            fill="none" 
            opacity={mapType === 'map' ? '1' : '0.4'}
          />

          {/* Venkatadri Colony Avenues */}
          <line x1="80" y1="80" x2="110" y2="350" stroke={mapType === 'map' ? '#fff' : '#4C594A'} strokeWidth="6" />
          <line x1="280" y1="80" x2="250" y2="350" stroke={mapType === 'map' ? '#fff' : '#4C594A'} strokeWidth="6" />
          <line x1="120" y1="210" x2="380" y2="210" stroke={mapType === 'map' ? '#fff' : '#4C594A'} strokeWidth="5" />
          <line x1="80" y1="150" x2="280" y2="150" stroke={mapType === 'map' ? '#fff' : '#4C594A'} strokeWidth="4" strokeDasharray="3 3" />
          <line x1="250" y1="270" x2="500" y2="270" stroke={mapType === 'map' ? '#fff' : '#4C594A'} strokeWidth="5" />

          {/* Central Green Park representation */}
          <circle 
            cx="140" 
            cy="240" 
            r="35" 
            fill={mapType === 'map' ? '#c0ecd0' : '#1e3823'} 
            stroke={mapType === 'map' ? '#9bd6ae' : '#2d5435'} 
            strokeWidth="1" 
          />
        </svg>

        {/* Labels & Landmarks Overlay */}
        <div className="absolute inset-0 pointer-events-none z-15">
          {/* Metro Landmark */}
          <div className="absolute top-[88px] left-[20px] bg-sky-100 text-sky-800 text-[10px] font-sans font-bold px-1.5 py-0.5 rounded border border-sky-300 shadow flex items-center gap-1">
            <Train className="h-3 w-3 text-sky-600" />
            <span>Malakpet Metro</span>
          </div>

          {/* Colony Park Label */}
          <div className="absolute top-[230px] left-[110px] text-emerald-805 text-emerald-800 text-[10px] font-serif font-black flex items-center gap-1 drop-shadow bg-white/70 px-1 py-0.5 rounded">
            <span>🌳 Venkatadri Colony Park</span>
          </div>
        </div>

        {/* Google Maps Search Bar inside Simulator */}
        <form 
          onSubmit={handleSearchSubmit}
          className="absolute top-3 left-3 right-3 sm:right-auto sm:w-96 bg-white rounded-lg shadow-lg border border-slate-250 border-slate-200 overflow-hidden flex items-center z-20"
        >
          <div className="pl-3 text-slate-400">
            <Search className="h-4 w-4" />
          </div>
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs text-slate-800 font-medium py-3 px-2 focus:outline-none"
            placeholder="Search Google Maps..."
          />
          <button 
            type="submit" 
            className="pr-3.5 pl-2 text-indigo-600 hover:text-indigo-700 font-bold text-xs shrink-0 select-none border-l border-slate-100 h-8 flex items-center gap-1 cursor-pointer"
          >
            <span>Search</span>
          </button>
        </form>

        {/* Feedback message for search query */}
        {showSearchFeedback && (
          <div className="absolute top-16 left-3 bg-indigo-900 text-white text-[10px] font-bold px-3 py-1.5 rounded shadow-lg z-20 max-w-xs animate-fade-in">
            📍 Centered search query near Asmanghad/New Malakpet campus!
          </div>
        )}

        {/* Embedded Interactive Google Map Sidebar inside the Simulator */}
        <div className="hidden md:flex absolute top-16 left-3 w-80 bg-white/95 backdrop-blur-sm rounded-lg shadow-xl border border-slate-200 p-4 flex-col gap-3 z-20 max-h-72 overflow-y-auto">
          <div className="border-b border-slate-100 pb-2">
            <h3 className="font-heading font-black text-sm text-indigo-950 uppercase tracking-tight">Genius Academy</h3>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-yellow-600 text-xs flex">★ ★ ★ ★ ★</span>
              <span className="text-[10px] text-slate-500 font-bold">(66 Reviews)</span>
            </div>
            <p className="text-[10px] text-indigo-800 font-mono font-medium mt-1">Educational Coaching Center</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-start gap-2 text-[10px] text-slate-650 font-medium">
              <MapPin className="h-3.5 w-3.5 text-indigo-600 shrink-0 mt-0.5" />
              <span>{addressText}</span>
            </div>
            
            <div className="flex items-center gap-2 text-[10px] text-slate-650 font-medium">
              <Phone className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
              <a href="tel:07799881200" className="text-indigo-650 text-indigo-600 font-bold hover:underline">07799 881200</a>
            </div>
          </div>

          <div className="text-[9.5px] bg-amber-50 rounded border border-amber-200 p-2 text-stone-800 leading-normal font-semibold">
            ✨ Regular batches running from Monday through Saturday (4 PM - 8:30 PM). Visit the center to interact with Prasad Rao.
          </div>
        </div>

        {/* The Google Maps Red Pin inside Simulator */}
        <div 
          onClick={() => setInfoOpen(!infoOpen)}
          className="absolute cursor-pointer transition-transform duration-300 hover:scale-110 z-20"
          style={{
            top: '200px', // Center location calculations
            left: '260px'
          }}
        >
          {/* Pulsing ring */}
          <span className="absolute -top-3.5 -left-3.5 flex h-11 w-11 pointer-events-none">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-70"></span>
            <span className="relative inline-flex rounded-full h-11 w-11 bg-indigo-600/10"></span>
          </span>

          {/* Genuine teardrop pin */}
          <div className="relative">
            <MapPin className="h-9 w-9 text-[#ea4335] fill-[#ea4335] filter drop-shadow-md" />
            <div className="absolute top-2 left-2.5 w-3 h-3 bg-white rounded-full flex items-center justify-center">
              <span className="h-1.5 w-1.5 bg-indigo-900 rounded-full"></span>
            </div>
          </div>
        </div>

        {/* Simulated Google Maps InfoWindow Popup */}
        {infoOpen && (
          <div className="absolute top-[80px] left-[150px] bg-white text-slate-800 p-3 rounded-lg border border-slate-300 shadow-2xl z-25 w-56 animate-fade-in-up">
            <div className="flex justify-between items-start border-b border-slate-100 pb-1 mb-1.5">
              <div>
                <strong className="text-[11px] font-sans font-black text-indigo-950 block">GENIUS ACADEMY</strong>
                <span className="text-[9px] text-slate-400 block font-mono">ESTD. 2018</span>
              </div>
              <button 
                onClick={() => setInfoOpen(false)} 
                className="text-slate-400 hover:text-slate-600 p-0.5 shrink-0"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="text-[10px] text-slate-600 leading-tight">
              Room 16-2-742/E. Inside Gated Complex. Adjacent to Green Park Entrance Lane.
            </p>
            <div className="mt-2 pt-1 border-t border-slate-100 flex justify-between items-center text-[9px] text-indigo-600 font-bold">
              <span>Directions Active</span>
              <a 
                href={`https://maps.google.com/?q=${encodeURIComponent(addressText)}`}
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center gap-0.5 hover:underline"
              >
                <span>OPEN</span>
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            </div>
          </div>
        )}

        {/* Live Map Activation Helper Banner */}
        <div className="absolute bottom-3 left-3 bg-indigo-900/95 backdrop-blur text-white px-3 py-2 rounded-lg border border-indigo-700/60 shadow-xl z-20 flex items-center gap-2 max-w-[280px] sm:max-w-sm">
          <Info className="h-4 w-4 text-indigo-300 shrink-0" />
          <div className="leading-tight">
            <span className="text-[9px] text-indigo-300 block font-bold uppercase tracking-wider">Map Status: Simulation Ready</span>
            <span className="text-[10px] font-sans font-medium">To connect real live satellite/panning feeds, click the option below.</span>
          </div>
          <button 
            type="button"
            onClick={() => setShowApiHelper(true)}
            className="bg-white/10 hover:bg-white/20 text-white rounded text-[9.5px] font-bold py-1 px-2 shrink-0 transition cursor-pointer"
          >
            Setup
          </button>
        </div>

        {/* Map Type Switcher & Zoom Controls for Simulator */}
        <div className="absolute bottom-3 right-3 flex flex-col gap-2 z-20">
          <div className="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden flex flex-col">
            <button 
              onClick={() => setZoomLevel(prev => Math.min(prev + 1, 18))}
              className="p-2.5 hover:bg-slate-50 border-b border-slate-100 text-slate-755 transition"
              title="Zoom In"
            >
              <ZoomIn className="h-4 w-4 text-slate-650" />
            </button>
            <button 
              onClick={() => setZoomLevel(prev => Math.max(prev - 1, 12))}
              className="p-2.5 hover:bg-slate-50 text-slate-755 transition"
              title="Zoom Out"
            >
              <ZoomOut className="h-4 w-4 text-slate-650" />
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-md border border-slate-200 p-1 flex gap-1">
            <button 
              onClick={() => setMapType('map')}
              className={`px-2 py-1 text-[10px] font-bold rounded transition ${mapType === 'map' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              Map
            </button>
            <button 
              onClick={() => setMapType('satellite')}
              className={`px-2 py-1 text-[10px] font-bold rounded transition ${mapType === 'satellite' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              Satellite
            </button>
          </div>
        </div>

      </div>
    );
  };

  return (
    <section id="location" className="py-16 bg-slate-100 border-b border-slate-200 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Map Left Column: Physical details and Landmarks directions */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-indigo-650 text-indigo-600 font-mono text-xs uppercase tracking-widest font-black">Physical Branch</span>
              <h2 className="font-sans font-black text-3xl text-indigo-950 mt-1 uppercase tracking-tight">Our Hyderabad Center</h2>
              <p className="text-slate-500 text-sm mt-3 leading-relaxed font-medium">
                We conduct intensive face-to-face tuition sessions at our physical academy located in the quiet residential surroundings of Venkatadri Nagar, Hyderabad. 
              </p>
            </div>

            {/* Address copy widget */}
            <div className="bg-white p-5 rounded border border-slate-200 space-y-4 shadow-sm">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold font-mono">CAMPUS ADDRESS:</span>
                <p className="text-xs text-slate-705 mt-2 font-sans font-semibold leading-relaxed select-all">
                  {addressText}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  onClick={handleCopyAddress}
                  className="inline-flex items-center space-x-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 px-3.5 py-2 rounded text-xs font-bold border border-slate-200 transition-all select-none cursor-pointer shadow-sm"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-black">Address Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-indigo-600" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(addressText)}`}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all select-none shadow"
                >
                  <span>Open Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Step direction guide */}
            <div className="space-y-3.5">
              <span className="text-xs text-slate-400 font-mono font-extrabold uppercase tracking-widest block">
                DIRECTIONS & NEIGHBORHOOD MARKERS:
              </span>
              
              <ul className="space-y-3">
                <li className="flex items-start space-x-3 text-xs text-slate-650 font-medium">
                  <div className="bg-indigo-50 text-indigo-700 p-1.5 rounded border border-indigo-200 font-bold mt-0.5 font-mono text-[9px] flex-shrink-0">
                    M1
                  </div>
                  <div className="leading-snug">
                    <strong className="text-indigo-950 font-black">From New Malakpet Metro Station:</strong> Just 4 minutes drive. Turn eastwards into Asmanghad colony avenue roads.
                  </div>
                </li>

                <li className="flex items-start space-x-3 text-xs text-slate-650 font-medium font-medium">
                  <div className="bg-emerald-50 text-emerald-800 p-1.5 rounded border border-emerald-200 font-bold mt-0.5 font-mono text-[9px] flex-shrink-0">
                    L1
                  </div>
                  <div className="leading-snug">
                    <strong className="text-indigo-950 font-black">Colony Landmark:</strong> Located adjacent to Venkatadri Nagar colony central green park avenue entrance. Inside safe gated sector.
                  </div>
                </li>

                <li className="flex items-start space-x-3 text-xs text-slate-650 font-medium">
                  <div className="bg-slate-100 text-slate-700 p-1.5 rounded border border-slate-200 font-bold mt-0.5 font-mono text-[9px] flex-shrink-0">
                    SEC
                  </div>
                  <div className="leading-snug">
                    <strong className="text-indigo-950 font-black">Secure Parental Pick-Up Area:</strong> Simple physical drop-off and physical safeguards configured so students operate in total secure physical perimeter.
                  </div>
                </li>
              </ul>
            </div>

          </div>

          {/* Map Right Column: The Google Maps block */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded overflow-hidden p-6 shadow-sm relative">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4 font-mono text-xs text-slate-450">
              <span className="flex items-center gap-1.5 uppercase font-extrabold text-indigo-950">
                <Compass className="h-4 w-4 text-indigo-600" />
                {hasValidKey ? 'LIVE GOOGLE MAPS FEEDS' : 'INTERACTIVE GOOGLE MAPS SIMULATOR'}
              </span>
              <button 
                onClick={() => setShowApiHelper(!showApiHelper)} 
                className="bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded text-[10px] text-indigo-700 border border-indigo-200 flex items-center gap-1 shadow-sm font-bold cursor-pointer transition-colors"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>API INTEGRATION DETAILS</span>
              </button>
            </div>

            {/* Render proper maps component based on environment keys */}
            {hasValidKey ? renderLiveGoogleMap() : renderGoogleMapSimulator()}

            {/* Instruction Accordion/Modal for connecting real Google Maps API */}
            {showApiHelper && (
              <div className="mt-4 p-5 bg-indigo-900 text-white rounded-lg border border-indigo-950 shadow-lg space-y-3.5 animate-fade-in text-xs leading-normal">
                <div className="flex justify-between items-start border-b border-indigo-800 pb-2">
                  <h4 className="font-heading font-black text-indigo-100 uppercase tracking-tight flex items-center gap-1">
                    <span>🗺️ Connecting Active Google Maps API</span>
                  </h4>
                  <button 
                    onClick={() => setShowApiHelper(false)} 
                    className="text-indigo-300 hover:text-white p-0.5 shrink-0"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                
                <p className="font-medium text-indigo-200">
                  This website code fully implements the modern Google Maps API v3 using the official <strong>@vis.gl/react-google-maps</strong> SDK wrappers.
                </p>

                <div className="space-y-2.5 bg-indigo-950/70 p-3 rounded border border-indigo-800 text-[11px] font-sans">
                  <p><strong>To activate real-time satellite imagery and map panning:</strong></p>
                  <ol className="list-decimal pl-5 space-y-2 text-indigo-200">
                    <li>Get an API key: <a href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" target="_blank" rel="noopener noreferrer" className="text-indigo-400 font-bold underline hover:text-indigo-300">Get a Google Maps API Key</a></li>
                    <li>Add the API key in your AI Studio project:</li>
                    <ul className="list-disc pl-5 mt-1 space-y-1 text-indigo-300">
                      <li>Open the <strong>Settings</strong> (⚙️ gear icon, top-right corner of AI Studio)</li>
                      <li>Select the <strong>Secrets</strong> panel</li>
                      <li>Create a secret name <code>GOOGLE_MAPS_PLATFORM_KEY</code></li>
                      <li>Paste your key as the value, press Enter</li>
                    </ul>
                  </ol>
                </div>

                <p className="text-[10px] text-indigo-300 italic">
                  *Once the key is added as a secret, the platform automatically rebuilds and launches the real map securely.
                </p>
              </div>
            )}

            {/* Legend specs */}
            <div className="mt-4 flex flex-wrap justify-between items-center gap-3 text-[10px] text-slate-500 font-mono leading-none border-t border-slate-100 pt-3.5">
              <span className="flex items-center gap-1 font-bold">
                <span className="h-2 w-2 bg-indigo-600 rounded-full inline-block animate-pulse"></span>
                <span>Active Tuition Perimeters</span>
              </span>
              <span className="flex items-center gap-1 font-bold">
                <span className="h-2 w-2 bg-emerald-500 rounded-full inline-block"></span>
                <span>Venkatadri Green Park Area</span>
              </span>
              <span className="flex items-center gap-1 font-bold">
                <Compass className="h-3.5 w-3.5 text-indigo-600" />
                <span>Metro Stations & Junctions</span>
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

// Sub-component wrapper that uses google map hooks - ONLY mounts when APIProvider is active to prevent crashes
function LiveMarkerWithWindow() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [open, setOpen] = useState(true);

  return (
    <>
      <AdvancedMarker 
        ref={markerRef} 
        position={CENTER_COORDS} 
        onClick={() => setOpen(prev => !prev)}
      >
        <Pin background="#4f46e5" glyphColor="#fff" borderColor="#312e81" />
      </AdvancedMarker>
      {open && (
        <InfoWindow anchor={marker} onCloseClick={() => setOpen(false)}>
          <div className="p-1 max-w-xs text-slate-800 font-sans">
            <strong className="text-xs text-indigo-950 font-black block">GENIUS ACADEMY</strong>
            <p className="text-[10px] text-slate-500 mt-1 font-medium select-text">
              16-2-742/E, Venkatadri Nagar Colony, Asmanghad, Hyderabad
            </p>
            <span className="text-[8.5px] uppercase font-mono font-bold text-indigo-700 tracking-wider block mt-1.5 pt-1.5 border-t border-slate-100">
              Active Admissions 2026-27
            </span>
          </div>
        </InfoWindow>
      )}
    </>
  );
}
