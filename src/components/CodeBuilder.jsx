import React, { useState } from 'react';
import { Sliders, Code, Clipboard, Check, Sparkles } from 'lucide-react';

export default function CodeBuilder({ theme }) {
  // Slider states
  const [borderRadius, setBorderRadius] = useState(16);
  const [blurAmount, setBlurAmount] = useState(12);
  const [shadowBlur, setShadowBlur] = useState(24);
  const [glowIntensity, setGlowIntensity] = useState(5);
  const [accentColor, setAccentColor] = useState('gold');
  const [copied, setCopied] = useState(false);

  const getAccentColorHex = () => {
    switch (accentColor) {
      case 'gold': return '#dfc399';
      case 'terracotta': return '#c97a53';
      case 'bronze': return '#a17a4a';
      case 'sand': return '#e5dfd9';
      default: return '#dfc399';
    }
  };

  const getAccentColorGlow = () => {
    switch (accentColor) {
      case 'gold': return 'rgba(223, 195, 153, ';
      case 'terracotta': return 'rgba(201, 122, 83, ';
      case 'bronze': return 'rgba(161, 122, 74, ';
      case 'sand': return 'rgba(229, 223, 217, ';
      default: return 'rgba(223, 195, 153, ';
    }
  };

  const generateTailwindCode = () => {
    return `<!-- Tailwind Configuration -->
<div className="bg-white/5 backdrop-blur-[${blurAmount}px] rounded-[${borderRadius}px] border border-white/10 shadow-[0_10px_${shadowBlur}px_rgba(0,0,0,0.4),_0_0_${glowIntensity}px_${getAccentColorGlow()}0.35)] p-6">
  <h3 className="text-white text-lg font-bold">Refracted Mesh Card</h3>
  <p className="text-gray-400 text-xs mt-1">Aman Kumar - 21BCS11812</p>
</div>`;
  };

  const generateCSSCode = () => {
    return `/* Raw CSS Configuration */
.refracted-mesh-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(${blurAmount}px);
  -webkit-backdrop-filter: blur(${blurAmount}px);
  border-radius: ${borderRadius}px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 10px ${shadowBlur}px rgba(0, 0, 0, 0.4),
              0 0 ${glowIntensity}px ${getAccentColorGlow()}0.35);
  padding: 24px;
}`;
  };

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 py-6 max-w-7xl mx-auto px-4 md:px-8">
      {/* Configuration Sliders Side */}
      <div className="w-full lg:w-80 flex flex-col gap-4 shrink-0">
        <div className="glass-container p-5 rounded-2xl flex flex-col gap-3">
          <div className="flex items-center gap-2 font-semibold text-sm"
            style={{ color: theme === 'light' ? '#a17a4a' : '#dfc399' }}>
            <Sliders className="w-4 h-4" /> CSS Variables Studio
          </div>
          <p className="text-xs leading-relaxed" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>
            Drag the range sliders below to modify layout styles in real-time, watching changes propagate to the canvas model.
          </p>
        </div>

        {/* Sliders Control Panel */}
        <div className="flex flex-col gap-4 p-5 rounded-2xl border"
          style={{
            backgroundColor: theme === 'light' ? '#ffffff' : 'rgba(8, 7, 6, 0.4)',
            borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)'
          }}
        >
          {/* Border Radius */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>Border Radius</span>
              <span style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>{borderRadius}px</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="50" 
              value={borderRadius} 
              onChange={(e) => setBorderRadius(parseInt(e.target.value))}
              className="w-full accent-[#c5a880] cursor-pointer"
            />
          </div>

          {/* Backdrop Blur */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>Backdrop Blur</span>
              <span style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>{blurAmount}px</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="40" 
              value={blurAmount} 
              onChange={(e) => setBlurAmount(parseInt(e.target.value))}
              className="w-full accent-[#c5a880] cursor-pointer"
            />
          </div>

          {/* Shadow Blur */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>Shadow Blur</span>
              <span style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>{shadowBlur}px</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="60" 
              value={shadowBlur} 
              onChange={(e) => setShadowBlur(parseInt(e.target.value))}
              className="w-full accent-[#c5a880] cursor-pointer"
            />
          </div>

          {/* Glowing Border intensity */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>Neon Glow Size</span>
              <span style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>{glowIntensity}px</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="30" 
              value={glowIntensity} 
              onChange={(e) => setGlowIntensity(parseInt(e.target.value))}
              className="w-full accent-[#c5a880] cursor-pointer"
            />
          </div>

          {/* Accent Color Pickers */}
          <div className="flex flex-col gap-2 pt-2 border-t" style={{ borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)' }}>
            <label className="text-[10px] uppercase font-bold tracking-wider" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>Accent Theme Glow</label>
            <div className="flex gap-2">
              {[
                { id: 'gold', colorClass: 'bg-[#dfc399]' },
                { id: 'terracotta', colorClass: 'bg-[#c97a53]' },
                { id: 'bronze', colorClass: 'bg-[#a17a4a]' },
                { id: 'sand', colorClass: 'bg-[#e5dfd9]' }
              ].map(color => (
                <button
                  key={color.id}
                  onClick={() => setAccentColor(color.id)}
                  className={`w-6 h-6 rounded-full ${color.colorClass} border cursor-pointer transition-transform ${
                    accentColor === color.id ? 'scale-110 border-white' : 'border-transparent'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Sandbox Canvas & Code Output */}
      <div className="flex-grow flex flex-col gap-6">
        
        {/* Visual Live Preview Viewport */}
        <div className="flex-grow flex flex-col items-center justify-center min-h-[280px] rounded-3xl border p-8 relative overflow-hidden"
          style={{
            backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(8, 7, 6, 0.4)',
            borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)'
          }}
        >
          {/* Animated Blob Backdrop elements representing liquid glass reflections */}
          <div className="absolute top-1/3 left-1/4 w-44 h-44 rounded-full blur-3xl animate-pulse" style={{ backgroundColor: getAccentColorHex() + '1A' }}></div>
          <div className="absolute bottom-1/3 right-1/4 w-44 h-44 rounded-full blur-3xl animate-pulse" style={{ backgroundColor: getAccentColorHex() + '1A', animationDelay: '1s' }}></div>

          {/* Output Card */}
          <div 
            className="w-full max-w-sm p-6 relative z-10 transition-all border"
            style={{
              backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.75)' : 'rgba(255, 255, 255, 0.05)',
              borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.15)' : 'rgba(255, 255, 255, 0.1)',
              backdropFilter: `blur(${blurAmount}px)`,
              WebkitBackdropFilter: `blur(${blurAmount}px)`,
              borderRadius: `${borderRadius}px`,
              boxShadow: theme === 'light' 
                ? `0 10px ${shadowBlur}px rgba(161, 122, 74, 0.08), 0 0 ${glowIntensity}px ${getAccentColorGlow()}0.25)`
                : `0 10px ${shadowBlur}px rgba(0,0,0,0.4), 0 0 ${glowIntensity}px ${getAccentColorGlow()}0.35)`
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full border"
                style={{
                  color: theme === 'light' ? '#a17a4a' : getAccentColorHex(),
                  backgroundColor: theme === 'light' ? 'rgba(161, 122, 74, 0.05)' : 'rgba(255, 255, 255, 0.05)',
                  borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.15)' : 'rgba(255, 255, 255, 0.1)'
                }}
              >
                Interactive Code Sandbox
              </span>
              <Sparkles className="w-4 h-4 opacity-50" style={{ color: getAccentColorHex() }} />
            </div>
            
            <h3 className="text-lg font-bold" style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>Refracted Mesh Card</h3>
            <p className="text-xs leading-relaxed mt-2" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>
              Aman Kumar • 21BCS11812. The shadow blur is set to <span className="font-semibold" style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>{shadowBlur}px</span> and border radius is <span className="font-semibold" style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>{borderRadius}px</span>.
            </p>
            
            <div className="mt-4 pt-3 border-t flex justify-between items-center text-[10px] text-gray-500"
              style={{ borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.1)' : 'rgba(255, 255, 255, 0.05)' }}>
              <span>Chandigarh University</span>
              <span>BE Electronics</span>
            </div>
          </div>
        </div>

        {/* Code Output Block */}
        <div className="glass-container rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b pb-3"
            style={{ borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)' }}>
            <span className="text-xs font-bold flex items-center gap-1.5" style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>
              <Code className="w-4 h-4 text-[#dfc399]" /> Export Configurations
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tailwind output */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-[10px]" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>
                <span>TAILWIND UTILITY CLASSES</span>
                <button 
                  onClick={() => copyToClipboard(generateTailwindCode())}
                  className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer text-[#c5a880]"
                >
                  {copied ? <Check className="w-3 h-3 text-teal-400" /> : <Clipboard className="w-3 h-3" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
              <pre className="p-4 rounded-xl font-mono text-[9px] overflow-x-auto h-28 leading-relaxed select-all border"
                style={{
                  backgroundColor: theme === 'light' ? '#fbfaf8' : '#080706',
                  borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)',
                  color: theme === 'light' ? '#a17a4a' : '#dfc399'
                }}
              >
                {generateTailwindCode()}
              </pre>
            </div>

            {/* CSS output */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-[10px]" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>
                <span>RAW CSS SYLESHEET</span>
                <button 
                  onClick={() => copyToClipboard(generateCSSCode())}
                  className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer text-[#c5a880]"
                >
                  {copied ? <Check className="w-3 h-3 text-teal-400" /> : <Clipboard className="w-3 h-3" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
              <pre className="p-4 rounded-xl font-mono text-[9px] overflow-x-auto h-28 leading-relaxed select-all border"
                style={{
                  backgroundColor: theme === 'light' ? '#fbfaf8' : '#080706',
                  borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)',
                  color: theme === 'light' ? '#a17a4a' : '#c5a880'
                }}
              >
                {generateCSSCode()}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
