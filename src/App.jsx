import React, { useState } from 'react';
import { LayoutGrid, Sliders, Settings, Heart, Laptop, Compass, Sparkles, BookOpen, Sun, Moon } from 'lucide-react';
import Dashboard from './components/Dashboard';
import UIPlayground from './components/UIPlayground';
import UXSimulators from './components/UXSimulators';
import CodeBuilder from './components/CodeBuilder';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedUIStyle, setSelectedUIStyle] = useState('glass');
  const [theme, setTheme] = useState('light'); // Default light mode, toggleable

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Triggered when clicking a Bento Grid card
  const handleSelectCard = (item) => {
    if (item.category === 'ui') {
      setSelectedUIStyle(item.id);
      setCurrentView('ui-playground');
    } else {
      setCurrentView('ux-simulators');
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans antialiased transition-colors duration-300 ${
      theme === 'light' ? 'light-theme bg-[#f7f4ee] text-[#3a322d]' : 'dark-theme bg-[#0f0d0c] text-[#d6cfc7]'
    }`}>
      
      {/* Global Navigation Header */}
      <header className="sticky top-0 z-50 bg-[#0f0d0c]/70 backdrop-blur-md border-b border-[#231f1d] px-4 md:px-8 py-4 light-theme:bg-[#f7f4ee]/70 light-theme:border-[#a17a4a]/10"
        style={{
          backgroundColor: theme === 'light' ? 'rgba(247, 244, 238, 0.75)' : 'rgba(15, 13, 12, 0.75)',
          borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)'
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo Branding */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setCurrentView('dashboard')}>
            <div className="w-8 h-8 rounded-lg bg-linear-to-tr from-[#a17a4a] to-[#dfc399] flex items-center justify-center text-black font-bold text-sm shadow-[0_0_15px_rgba(223,195,153,0.3)]">
              Ω
            </div>
            <div>
              <span className="font-bold text-sm md:text-base" style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>UI/UX Studio Labs</span>
              <span className="text-[9px] text-[#a17a4a] block uppercase tracking-widest font-bold">Chandigarh University</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            {[
              { id: 'dashboard', label: 'Bento Grid', icon: LayoutGrid },
              { id: 'ui-playground', label: 'UI Sandbox', icon: Laptop },
              { id: 'ux-simulators', label: 'UX Simulators', icon: Compass },
              { id: 'code-builder', label: 'Code Builder', icon: Sliders }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentView(tab.id)}
                  className={`flex items-center gap-1.5 px-4 py-2 text-xs md:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
                    currentView === tab.id
                      ? 'bg-[#c5a880] text-black shadow-md'
                      : theme === 'light'
                        ? 'text-gray-600 hover:text-black hover:bg-gray-200'
                        : 'text-gray-400 hover:text-white hover:bg-[#1a1614]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Controls Menu */}
          <div className="flex items-center gap-2.5">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center"
              style={{
                backgroundColor: theme === 'light' ? '#ffffff' : '#1c1816',
                borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.2)' : 'rgba(255,255,255,0.05)',
                color: theme === 'light' ? '#a17a4a' : '#dfc399'
              }}
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {/* Student Profile Identity Panel */}
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-semibold" style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>Aman Kumar</span>
                <span className="text-[10px] text-[#a17a4a] font-mono">21BCS11812</span>
              </div>
              <div className="w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs text-[#dfc399]"
                style={{
                  backgroundColor: theme === 'light' ? '#ffffff' : '#1c1816',
                  borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.2)' : 'rgba(35, 31, 29, 0.8)'
                }}
              >
                AK
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container Views Rendering */}
      <main className="flex-grow">
        {currentView === 'dashboard' && <Dashboard onSelectCard={handleSelectCard} theme={theme} />}
        {currentView === 'ui-playground' && <UIPlayground initialStyle={selectedUIStyle} theme={theme} />}
        {currentView === 'ux-simulators' && <UXSimulators theme={theme} />}
        {currentView === 'code-builder' && <CodeBuilder theme={theme} />}
      </main>

      {/* Global Footer */}
      <footer className="border-t py-8 px-4 md:px-8 mt-12"
        style={{
          borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)',
          backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.3)' : 'rgba(12, 10, 9, 0.5)'
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            &copy; 2026 UI/UX (GET STARTED WITH FIGMA) Project Report System.
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px]">
            <span className="text-gray-400">Developer Profile: Aman Kumar</span>
            <span className="text-gray-800">|</span>
            <span className="text-[#a17a4a]">21BCS11812</span>
            <span className="text-gray-800">|</span>
            <span> Chandigarh University</span>
          </div>
        </div>
      </footer>

      {/* Bottom Sticky Mobile Menu (Visible only on mobile viewports) */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-50 glass-container p-2 rounded-xl flex items-center justify-around">
        {[
          { id: 'dashboard', icon: LayoutGrid, label: 'Bento' },
          { id: 'ui-playground', icon: Laptop, label: 'UI' },
          { id: 'ux-simulators', icon: Compass, label: 'UX' },
          { id: 'code-builder', icon: Sliders, label: 'Code' }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentView(tab.id)}
              className={`flex flex-col items-center p-2 rounded-lg gap-0.5 cursor-pointer ${
                currentView === tab.id ? 'text-[#dfc399]' : 'text-gray-500'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[8px] uppercase tracking-wider font-bold">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
