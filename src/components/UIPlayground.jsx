import React, { useState } from 'react';
import { Sliders, Info, Cpu, CheckCircle, Heart, BarChart2, ShieldCheck, Mail, Lock, User } from 'lucide-react';

const STYLES_LIST = [
  { id: 'flat', name: 'Flat Design', desc: 'Simple 2D colors, zero shadows, sharp corners.' },
  { id: 'skeuo', name: 'Skeuomorphism', desc: 'Realistic bevels, gloss gradients, and 3D buttons.' },
  { id: 'neu', name: 'Neumorphism', desc: 'Soft UI extrusions created with dual outset/inset shadows.' },
  { id: 'glass', name: 'Glassmorphism', desc: 'Frosted glass transparency, background blur, and thin borders.' },
  { id: 'clay', name: 'Claymorphism', desc: 'Rounded objects with warm hues and inner shadow 3D effects.' },
  { id: 'material', name: 'Material Design', desc: 'Shadow-based paper layers, clean grids, and standard components.' },
  { id: 'bento', name: 'Bento Grid', desc: 'Modular grid cells sorting stats and layouts into clean panels.' },
  { id: 'liq-glass', name: 'Liquid Glass', desc: 'Premium VisionOS styling with refraction, glow, and refractions.' },
  { id: 'brutalist', name: 'Brutalist UI', desc: 'Thick black borders, raw high-contrast fills, and bold monospace.' },
  { id: 'minimalist', name: 'Minimalist UI', desc: 'Clean typographic layout with generous margins and no borders.' },
  { id: 'cyberpunk', name: 'Cyberpunk HUD', desc: 'Neon glowing lines, HUD grid overlays, and warning terminal logs.' },
  { id: 'dark-mode', name: 'Dark Mode', desc: 'High-contrast neon controls against charcoal/deep slate card sheets.' }
];

export default function UIPlayground({ initialStyle = 'glass', theme }) {
  const [selectedStyle, setSelectedStyle] = useState(initialStyle);
  const [dummyPage, setDummyPage] = useState('home'); // 'home', 'analytics', 'pricing', 'contact'
  
  // Interactive States
  const [emailInput, setEmailInput] = useState('');
  const [newsletterAlert, setNewsletterAlert] = useState('');
  const [username, setUsername] = useState('Aman Kumar');
  const [rollNumber, setRollNumber] = useState('21BCS11812');
  const [loginAlert, setLoginAlert] = useState('');
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Validate Figma Layout grids', completed: true },
    { id: 2, text: 'Calibrate Claymorphic inset depth shadows', completed: false },
    { id: 3, text: 'Deploy Cupertino design specifications', completed: false }
  ]);
  const [likedCards, setLikedCards] = useState({ card1: false, card2: false });

  // Styles generators based on active selection
  const getContainerStyle = () => {
    switch (selectedStyle) {
      case 'flat':
        return {
          className: 'bg-white border-2 border-black rounded-none shadow-none text-black p-6 w-full max-w-xl transition-all duration-300',
          style: {}
        };
      case 'skeuo':
        return {
          className: 'bg-linear-to-b from-[#faf5f0] to-[#e4d5c9] rounded-2xl border border-[#bfae9e] text-[#3a322d] p-6 w-full max-w-xl transition-all duration-300',
          style: {
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8), 0 10px 25px rgba(161,122,74,0.18)'
          }
        };
      case 'neu':
        return {
          className: 'rounded-[30px] border-none text-gray-700 p-6 w-full max-w-xl transition-all duration-300',
          style: {
            backgroundColor: theme === 'light' ? '#f0ebd8' : '#1e1a18',
            boxShadow: theme === 'light'
              ? '9px 9px 18px #d5cfbc, -9px -9px 18px #ffffff'
              : '9px 9px 18px #0c0a09, -9px -9px 18px #302925'
          }
        };
      case 'glass':
        return {
          className: 'bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 shadow-2xl p-6 w-full max-w-xl transition-all duration-300',
          style: {
            color: theme === 'light' ? '#3a322d' : 'white'
          }
        };
      case 'clay':
        return {
          className: 'rounded-[32px] border-none p-6 text-[#5e4020] w-full max-w-xl transition-all duration-300',
          style: {
            backgroundColor: '#ffebe8',
            boxShadow: 'inset -6px -6px 12px rgba(185, 95, 55, 0.18), inset 6px 6px 12px rgba(255, 255, 255, 0.95), 0 10px 25px rgba(185, 95, 55, 0.12)'
          }
        };
      case 'material':
        return {
          className: 'bg-white rounded-lg shadow-[0_3px_5px_-1px_rgba(0,0,0,0.15),_0_6px_10px_0_rgba(0,0,0,0.1),_0_1px_18px_0_rgba(0,0,0,0.08)] text-gray-800 p-6 w-full max-w-xl transition-all duration-300',
          style: {}
        };
      case 'bento':
        return {
          className: 'bg-[#181513] border border-[#2e2723] rounded-2xl text-white p-6 w-full max-w-xl transition-all duration-300',
          style: {}
        };
      case 'liq-glass':
        return {
          className: 'bg-white/15 backdrop-blur-xl rounded-2xl border border-white/20 p-6 w-full max-w-xl transition-all duration-300',
          style: {
            boxShadow: '0 0 30px rgba(223,195,153,0.1), inset 0 1px 2px rgba(255,255,255,0.45)',
            color: theme === 'light' ? '#3a322d' : 'white'
          }
        };
      case 'brutalist':
        return {
          className: 'bg-[#fcf7ee] border-[3px] border-black rounded-none text-black p-6 w-full max-w-xl transition-all duration-300',
          style: {
            boxShadow: '6px 6px 0 #000000'
          }
        };
      case 'minimalist':
        return {
          className: 'bg-[#fcfbf9] rounded-none border-none text-black p-6 w-full max-w-xl transition-all duration-300',
          style: {}
        };
      case 'cyberpunk':
        return {
          className: 'bg-black border border-[#dfc399] rounded-none text-[#dfc399] p-6 w-full max-w-xl font-mono transition-all duration-300',
          style: {
            boxShadow: '0 0 15px rgba(223, 195, 153, 0.2)'
          }
        };
      case 'dark-mode':
        return {
          className: 'bg-[#0f0d0c] border border-[#231f1d] rounded-2xl text-[#d6cfc7] p-6 w-full max-w-xl transition-all duration-300',
          style: {}
        };
      default:
        return { className: 'bg-white text-black p-6 w-full max-w-xl', style: {} };
    }
  };

  const getButtonStyle = (primary = true) => {
    const base = 'px-3 py-1.5 text-xs font-semibold cursor-pointer transition-all duration-200 ';
    switch (selectedStyle) {
      case 'flat':
        return base + (primary
          ? 'bg-black text-white border border-black rounded-none hover:bg-neutral-800'
          : 'bg-[#e5dfd9] text-black border border-black rounded-none hover:bg-neutral-200');
      case 'skeuo':
        return base + (primary
          ? 'bg-linear-to-b from-[#dfc399] to-[#c5a880] border border-[#a17a4a] text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.4),_0_2px_4px_rgba(0,0,0,0.15)] rounded-lg active:scale-95'
          : 'bg-linear-to-b from-[#ffffff] to-[#e5dfd9] border border-[#bfae9e] text-gray-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),_0_2px_4px_rgba(0,0,0,0.05)] rounded-lg active:scale-95');
      case 'neu':
        return base + (primary
          ? 'shadow-[3px_3px_6px_#c3bbb3,_-3px_-3px_6px_#ffffff] bg-[#e5dfd9] text-[#3a322d] rounded-xl active:shadow-[inset_2px_2px_4px_#c3bbb3,_inset_-2px_-2px_4px_#ffffff]'
          : 'shadow-[inset_2px_2px_4px_#c3bbb3,_inset_-2px_-2px_4px_#ffffff] bg-[#e5dfd9] text-gray-500 rounded-xl');
      case 'glass':
        return base + (primary
          ? 'bg-[#c5a880] text-black border border-white/10 rounded-xl shadow-lg backdrop-blur-xs hover:bg-[#bba077] active:scale-95'
          : 'bg-white/10 text-white border border-white/15 rounded-xl hover:bg-white/20 active:scale-95');
      case 'clay':
        return base + (primary
          ? 'bg-[#c97a53] text-white shadow-[inset_-3px_-3px_6px_rgba(0,0,0,0.15),_inset_3px_3px_6px_rgba(255,255,255,0.4),_0_5px_15px_rgba(201,122,83,0.25)] rounded-2xl hover:scale-105 active:scale-95'
          : 'bg-[#ffccbc] text-[#793c20] shadow-[inset_-3px_-3px_6px_rgba(0,0,0,0.05),_inset_3px_3px_6px_rgba(255,255,255,0.6)] rounded-2xl hover:scale-105 active:scale-95');
      case 'material':
        return base + (primary
          ? 'bg-[#a17a4a] hover:bg-[#b58c5c] text-white rounded shadow-md hover:shadow-lg transition-all active:scale-95'
          : 'bg-transparent text-[#a17a4a] hover:bg-black/5 rounded');
      case 'bento':
        return base + (primary
          ? 'bg-white text-black rounded-lg hover:bg-gray-100 active:scale-95'
          : 'bg-[#2a221b] text-white rounded-lg border border-white/10 active:scale-95');
      case 'liq-glass':
        return base + (primary
          ? 'bg-linear-to-tr from-[#dfc399] to-[#a17a4a] text-black rounded-full shadow-[0_0_15px_rgba(223,195,153,0.3)] active:scale-95'
          : 'bg-white/10 text-white rounded-full border border-white/20 hover:bg-white/15 active:scale-95');
      case 'brutalist':
        return base + (primary
          ? 'bg-[#dfc399] border-2 border-black rounded-none shadow-[2px_2px_0_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
          : 'bg-white border-2 border-black rounded-none shadow-[2px_2px_0_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none');
      case 'minimalist':
        return base + (primary
          ? 'bg-black text-white hover:bg-neutral-800 rounded-none border border-black'
          : 'bg-transparent text-black hover:bg-neutral-100 rounded-none border border-black');
      case 'cyberpunk':
        return base + (primary
          ? 'bg-black border border-[#dfc399] text-[#dfc399] hover:bg-[#dfc399]/15 rounded-none uppercase tracking-wider'
          : 'bg-[#3a3025]/20 border border-[#dfc399]/40 text-[#dfc399]/85 rounded-none');
      case 'dark-mode':
        return base + (primary
          ? 'bg-[#dfc399] text-black rounded-xl hover:bg-[#c5a880]'
          : 'bg-[#1e1816] text-[#dfc399] rounded-xl border border-[#3e342f]');
      default:
        return base + 'bg-[#a17a4a] text-white rounded';
    }
  };

  const getInputStyle = () => {
    const base = 'flex-grow text-xs px-3 py-1.5 focus:outline-none placeholder-gray-400 ';
    switch (selectedStyle) {
      case 'flat':
        return base + 'bg-white border border-black rounded-none text-black';
      case 'skeuo':
        return base + 'bg-white border border-[#bfae9e] rounded-lg text-black shadow-inner';
      case 'neu':
        return base + 'bg-[#e5dfd9] shadow-[inset_2px_2px_5px_#c3bbb3,_inset_-2px_-2px_5px_#ffffff] rounded-xl text-gray-700 placeholder-gray-500';
      case 'glass':
        return base + 'bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30';
      case 'clay':
        return base + 'bg-[#ffebee] shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.05),_inset_2px_2px_4px_rgba(150,110,60,0.1)] rounded-2xl text-[#5e4020] placeholder-red-950/30';
      case 'material':
        return base + 'bg-transparent border-b-2 border-gray-300 focus:border-[#a17a4a] text-gray-800';
      case 'bento':
        return base + 'bg-[#2a221b] border border-white/10 rounded-lg text-white placeholder-gray-500';
      case 'liq-glass':
        return base + 'bg-white/5 border border-white/15 rounded-full text-white placeholder-white/20';
      case 'brutalist':
        return base + 'bg-white border-2 border-black rounded-none text-black focus:bg-[#dfc399]/10 placeholder-gray-500';
      case 'minimalist':
        return base + 'bg-transparent border-b border-black text-black';
      case 'cyberpunk':
        return base + 'bg-black border border-[#dfc399]/60 focus:border-[#dfc399] text-[#dfc399] placeholder-[#dfc399]/40';
      case 'dark-mode':
        return base + 'bg-[#1a1614] border border-[#2a231f] rounded-xl text-white placeholder-gray-600';
      default:
        return base + 'bg-white border text-black';
    }
  };

  const getSubCardStyle = () => {
    const base = 'flex flex-col gap-2 p-4 transition-all duration-200 ';
    switch (selectedStyle) {
      case 'flat':
        return base + 'bg-white border border-black rounded-none text-black';
      case 'skeuo':
        return base + 'bg-linear-to-b from-[#faf6f2] to-[#ebe1d5] border border-[#d2c2b0] rounded-xl shadow-xs text-[#3a322d]';
      case 'neu':
        return base + 'bg-[#e5dfd9] shadow-[4px_4px_8px_#c3bbb3,_-4px_-4px_8px_#ffffff] rounded-2xl text-gray-700';
      case 'glass':
        return base + 'bg-white/5 border border-white/10 rounded-xl backdrop-blur-xs text-white';
      case 'clay':
        return base + 'bg-[#e8f5e9] shadow-[inset_-3px_-3px_6px_rgba(0,0,0,0.06),_inset_3px_3px_6px_#ffffff,_0_4px_10px_rgba(0,0,0,0.05)] rounded-2xl text-[#1b5e20]';
      case 'material':
        return base + 'bg-[#fafafa] rounded shadow-sm border border-gray-100 text-gray-800';
      case 'bento':
        return base + 'bg-[#201c1a] border border-[#302925] rounded-xl text-white';
      case 'liq-glass':
        return base + 'bg-white/10 border border-white/15 rounded-xl shadow-md text-white';
      case 'brutalist':
        return base + 'bg-white border-2 border-black rounded-none text-black shadow-[3px_3px_0_#000000]';
      case 'minimalist':
        return base + 'bg-transparent border-none pl-0 border-l border-gray-200 text-black';
      case 'cyberpunk':
        return base + 'bg-black border border-[#dfc399]/40 text-[#dfc399] font-mono text-[11px]';
      case 'dark-mode':
        return base + 'bg-[#181513] border border-[#2a231f] rounded-xl text-[#d6cfc7]';
      default:
        return base + 'bg-white border text-black';
    }
  };

  // Submissions handler
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setNewsletterAlert(`Subscribed ${emailInput} successfully!`);
    setEmailInput('');
    setTimeout(() => setNewsletterAlert(''), 4000);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginAlert(`Access Granted: Welcome Developer ${username} (${rollNumber}) to Chandigarh University UI Portal!`);
    setTimeout(() => setLoginAlert(''), 5000);
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const containerData = getContainerStyle();

  return (
    <div className="flex flex-col lg:flex-row gap-8 py-6 max-w-7xl mx-auto px-4 md:px-8">
      
      {/* Controls Sidebar */}
      <div className="w-full lg:w-80 flex flex-col gap-4">
        <div className="glass-container p-5 rounded-2xl flex flex-col gap-3">
          <div className="flex items-center gap-2 font-semibold text-sm"
            style={{ color: theme === 'light' ? '#a17a4a' : '#dfc399' }}>
            <Sliders className="w-4 h-4" /> UI Paradigm Selector
          </div>
          <p className="text-xs leading-relaxed" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>
            Select a theme below to apply its visual design system guidelines to the dummy website mockup container.
          </p>
        </div>

        {/* Styles Grid List */}
        <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 scrollbar-none">
          {STYLES_LIST.map(style => (
            <button
              key={style.id}
              onClick={() => setSelectedStyle(style.id)}
              className={`flex flex-col text-left p-3 rounded-xl border transition-all min-w-[150px] lg:min-w-0 cursor-pointer ${
                selectedStyle === style.id
                  ? 'bg-[#2a221b] border-[#c5a880] text-white shadow-inner'
                  : theme === 'light'
                    ? 'bg-white border-gray-200 text-gray-700 hover:bg-gray-100 hover:text-black'
                    : 'bg-gray-950/40 border-gray-900 text-gray-400 hover:bg-[#1a1614]/60 hover:text-white'
              }`}
            >
              <span className="font-semibold text-xs md:text-sm">{style.name}</span>
              <span className="text-[10px] text-gray-500 mt-1 line-clamp-1 lg:line-clamp-2 leading-relaxed">
                {style.desc}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Sandbox Canvas */}
      <div className="flex-grow flex flex-col gap-6 items-center justify-center min-h-[550px] rounded-3xl border p-8 relative overflow-hidden"
        style={{
          backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(8, 7, 6, 0.4)',
          borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)'
        }}
      >
        {/* Dynamic Glassmorphism Blob Backdrops */}
        {(selectedStyle === 'glass' || selectedStyle === 'liq-glass') && (
          <>
            <div className="absolute top-1/4 left-1/3 w-60 h-60 bg-[#a17a4a]/12 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/3 w-60 h-60 bg-[#dfc399]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
          </>
        )}

        {/* Dynamic Website Container Mockup */}
        <div className={containerData.className} style={containerData.style}>
          
          {/* Website Header Nav */}
          <div className="flex flex-col sm:flex-row items-center justify-between pb-4 border-b gap-3 mb-6"
            style={{ borderColor: selectedStyle === 'brutalist' ? '#000000' : 'rgba(161,122,74,0.15)' }}>
            <div className="flex items-center gap-1.5 font-extrabold text-sm tracking-wider uppercase">
              <Cpu className="w-4 h-4 text-[#c5a880]" /> CU.Studio
            </div>
            
            {/* Interactive Inner Page Navigation Bar */}
            <div className="flex gap-4 text-[10px] uppercase font-bold tracking-wider">
              {[
                { id: 'home', label: 'Home' },
                { id: 'analytics', label: 'Analytics' },
                { id: 'pricing', label: 'Pricing' },
                { id: 'contact', label: 'Login' }
              ].map(page => (
                <button
                  key={page.id}
                  onClick={() => setDummyPage(page.id)}
                  className={`cursor-pointer hover:opacity-100 transition-opacity ${
                    dummyPage === page.id 
                      ? 'text-[#a17a4a] underline decoration-2 underline-offset-4' 
                      : 'opacity-60'
                  }`}
                >
                  {page.label}
                </button>
              ))}
            </div>
            
            <button 
              onClick={() => setDummyPage('contact')} 
              className={getButtonStyle(true) + ' !py-1 !px-2.5'}
            >
              Sign In
            </button>
          </div>

          {/* VIEWPORT PAGE 1: HOME PAGE VIEW */}
          {dummyPage === 'home' && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <span className="text-[9px] uppercase tracking-widest font-extrabold"
                  style={{ color: selectedStyle === 'cyberpunk' ? '#dfc399' : '#c97a53' }}>
                  ✦ Live Website Landing Canvas
                </span>
                <h1 className="text-xl md:text-2xl font-bold leading-tight tracking-tight">
                  Deploy Intelligent SaaS Interfaces
                </h1>
                <p className="text-xs leading-relaxed opacity-80">
                  Visualizing 12 UI design systems dynamically. Click the page tabs above (Home, Analytics, Pricing, Login) to explore styled components.
                </p>
              </div>

              {/* Newsletter Subscription Form */}
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input 
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Aman@cuchd.in"
                  required
                  className={getInputStyle()}
                />
                <button type="submit" className={getButtonStyle(true)}>
                  Subscribe
                </button>
              </form>

              {newsletterAlert && (
                <div className="p-3 rounded-xl border text-[11px] font-medium flex items-center gap-2"
                  style={{
                    backgroundColor: selectedStyle === 'clay' ? '#e8f5e9' : 'rgba(16, 185, 129, 0.08)',
                    borderColor: selectedStyle === 'brutalist' ? '#000' : 'rgba(16, 185, 129, 0.2)',
                    color: selectedStyle === 'clay' ? '#1b5e20' : '#10b981'
                  }}
                >
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>{newsletterAlert}</span>
                </div>
              )}

              {/* Grid Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={getSubCardStyle()}>
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-bold uppercase tracking-wider opacity-60">Claymorphism 3D</span>
                    <button onClick={() => setLikedCards(p => ({ ...p, card1: !p.card1 }))} className="cursor-pointer">
                      <Heart className={`w-3.5 h-3.5 ${likedCards.card1 ? 'fill-red-500 text-red-500' : 'opacity-40'}`} />
                    </button>
                  </div>
                  <h3 className="font-bold text-xs">Tactile Layout Depth</h3>
                  <p className="text-[10px] leading-relaxed opacity-75">
                    Tactile inner shadow details shift instantly according to design rules.
                  </p>
                </div>

                <div className={getSubCardStyle()}>
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-bold uppercase tracking-wider opacity-60">Student profile</span>
                    <button onClick={() => setLikedCards(p => ({ ...p, card2: !p.card2 }))} className="cursor-pointer">
                      <Heart className={`w-3.5 h-3.5 ${likedCards.card2 ? 'fill-red-500 text-red-500' : 'opacity-40'}`} />
                    </button>
                  </div>
                  <h3 className="font-bold text-xs">Developer Identity</h3>
                  <p className="text-[10px] leading-relaxed opacity-75">
                    Design system constructed by Aman Kumar (21BCS11812).
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* VIEWPORT PAGE 2: ANALYTICS DASHBOARD VIEW */}
          {dummyPage === 'analytics' && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h2 className="text-lg font-bold">Metrics Dashboard Analytics</h2>
                <p className="text-[10px] opacity-75">Aman Kumar (21BCS11812) - Live Database Monitor</p>
              </div>

              {/* Stats Rows */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className={getSubCardStyle() + ' text-center !py-3'}>
                  <span className="text-[9px] uppercase tracking-wider opacity-60">Latency</span>
                  <span className="text-sm font-bold block mt-1">12.5 ms</span>
                </div>
                <div className={getSubCardStyle() + ' text-center !py-3'}>
                  <span className="text-[9px] uppercase tracking-wider opacity-60">Active sessions</span>
                  <span className="text-sm font-bold block mt-1">1,894</span>
                </div>
                <div className={getSubCardStyle() + ' text-center !py-3'}>
                  <span className="text-[9px] uppercase tracking-wider opacity-60">Build Check</span>
                  <span className="text-sm font-semibold text-green-500 block mt-1">PASS</span>
                </div>
              </div>

              {/* Interactive task checklist check */}
              <div className={getSubCardStyle()}>
                <h3 className="text-xs font-bold mb-2 flex items-center gap-1.5">
                  <BarChart2 className="w-3.5 h-3.5 text-[#a17a4a]" /> Development Checklist Tasks
                </h3>
                <div className="flex flex-col gap-2">
                  {tasks.map(t => (
                    <label key={t.id} className="flex items-center gap-2 text-[10px] cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={t.completed} 
                        onChange={() => toggleTask(t.id)} 
                        className="rounded border-gray-400 accent-[#c5a880]"
                      />
                      <span className={t.completed ? 'line-through opacity-55' : ''}>{t.text}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* VIEWPORT PAGE 3: PRICING TIER SCHEMAS */}
          {dummyPage === 'pricing' && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1 text-center">
                <h2 className="text-lg font-bold">Simple Licensing & Pricing</h2>
                <p className="text-[10px] opacity-75">Pay-as-you-grow plans for UI/UX styling studios</p>
              </div>

              {/* Pricing Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                
                {/* Standard Free */}
                <div className={getSubCardStyle() + ' relative overflow-hidden'}>
                  <span className="text-[8px] bg-gray-500/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider max-w-max">Basic</span>
                  <div className="my-2">
                    <span className="text-base font-extrabold">$0</span>
                    <span className="text-[8px] opacity-60">/month</span>
                  </div>
                  <div className="text-[8px] flex flex-col gap-1 opacity-85 my-2">
                    <div>&bull; 1 Active Workspace</div>
                    <div>&bull; Standard Typography</div>
                  </div>
                  <button className={getButtonStyle(false) + ' !py-1 w-full mt-auto'}>Select</button>
                </div>

                {/* Pro Tier */}
                <div className={getSubCardStyle() + ' relative border-[#c5a880]/30 border-2'}>
                  <div className="absolute top-2 right-2 text-[7px] bg-[#a17a4a] text-black px-1.5 py-0.5 font-bold uppercase tracking-widest rounded">Best</div>
                  <span className="text-[8px] bg-[#a17a4a]/10 text-[#a17a4a] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider max-w-max">Pro Studio</span>
                  <div className="my-2">
                    <span className="text-base font-extrabold">$29</span>
                    <span className="text-[8px] opacity-60">/month</span>
                  </div>
                  <div className="text-[8px] flex flex-col gap-1 opacity-85 my-2">
                    <div>&bull; 14 UI Design Styles</div>
                    <div>&bull; Access code builders</div>
                  </div>
                  <button className={getButtonStyle(true) + ' !py-1 w-full mt-auto'}>Checkout</button>
                </div>

                {/* Enterprise Tier */}
                <div className={getSubCardStyle()}>
                  <span className="text-[8px] bg-gray-500/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider max-w-max">Custom</span>
                  <div className="my-2">
                    <span className="text-base font-extrabold">$199</span>
                    <span className="text-[8px] opacity-60">/month</span>
                  </div>
                  <div className="text-[8px] flex flex-col gap-1 opacity-85 my-2">
                    <div>&bull; Custom WebGL 3D</div>
                    <div>&bull; 24/7 Priority support</div>
                  </div>
                  <button className={getButtonStyle(false) + ' !py-1 w-full mt-auto'}>Contact</button>
                </div>

              </div>
            </div>
          )}

          {/* VIEWPORT PAGE 4: LOGIN / CONTACT PORTAL */}
          {dummyPage === 'contact' && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h2 className="text-lg font-bold">Developer Authentication</h2>
                <p className="text-[10px] opacity-75">Sign in to sync Figma layout styles to live servers</p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleLoginSubmit} className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold tracking-wider opacity-60 flex items-center gap-1">
                    <User className="w-3 h-3" /> Student Name
                  </label>
                  <input 
                    type="text" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    required 
                    className={getInputStyle() + ' !w-full'}
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold tracking-wider opacity-60 flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Roll Number / UID
                  </label>
                  <input 
                    type="text" 
                    value={rollNumber} 
                    onChange={(e) => setRollNumber(e.target.value)} 
                    required 
                    className={getInputStyle() + ' !w-full'}
                  />
                </div>

                <button type="submit" className={getButtonStyle(true) + ' w-full mt-2'}>
                  Authenticate Portal
                </button>
              </form>

              {loginAlert && (
                <div className="p-3 rounded-xl border text-[10px] leading-relaxed flex items-start gap-2"
                  style={{
                    backgroundColor: selectedStyle === 'clay' ? '#e8f5e9' : 'rgba(16, 185, 129, 0.08)',
                    borderColor: selectedStyle === 'brutalist' ? '#000' : 'rgba(16, 185, 129, 0.2)',
                    color: selectedStyle === 'clay' ? '#1b5e20' : '#10b981'
                  }}
                >
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{loginAlert}</span>
                </div>
              )}
            </div>
          )}

          {/* Dummy Website Footer */}
          <div className="border-t pt-3 flex justify-between items-center text-[9px] opacity-60 mt-6"
            style={{ borderColor: selectedStyle === 'brutalist' ? '#000000' : 'rgba(0,0,0,0.08)' }}>
            <span>© 2026 CU.Studio</span>
            <span className="font-mono">Aman Kumar (21BCS11812)</span>
          </div>

        </div>

        {/* Informational Footer Card */}
        <div className="w-full max-w-xl glass-container p-4 rounded-xl mt-4 flex gap-3 text-xs text-gray-400">
          <Info className="w-5 h-5 text-[#dfc399] shrink-0" />
          <div className="dark:text-gray-400 text-gray-600">
            <span className="font-semibold text-gray-800 dark:text-white">Website Simulator Specs:</span> Toggle the selector sidebar to preview standard landing page components like buttons, input fields, header navigation, and feature cards rendered in all 12 styles.
          </div>
        </div>
      </div>
    </div>
  );
}
