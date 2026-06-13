import React, { useState, useEffect } from 'react';
import { Network, Eye, MessageSquare, Plus, Minus, CheckCircle, AlertCircle, Volume2, Sparkles, Send } from 'lucide-react';

export default function UXSimulators({ theme }) {
  const [activeSimulator, setActiveSimulator] = useState('ia');

  // 1. INFORMATION ARCHITECTURE STATE
  const [expandedNodes, setExpandedNodes] = useState({
    root: true,
    dashboard: true,
    settings: false,
    analytics: false
  });

  const toggleNode = (nodeId) => {
    setExpandedNodes(prev => ({ ...prev, [nodeId]: !prev[nodeId] }));
  };

  // 2. ACCESSIBILITY INSPECTOR STATE
  const [bgColor, setBgColor] = useState(theme === 'light' ? '#ffffff' : '#1e1a18'); // Dynamic default background
  const [textColor, setTextColor] = useState(theme === 'light' ? '#a17a4a' : '#f5e6d3'); // Dynamic default text
  const [contrastRatio, setContrastRatio] = useState(14.5);
  const [speakOutput, setSpeakOutput] = useState('');

  // Update background and text when theme changes if they are defaults
  useEffect(() => {
    if (theme === 'light') {
      setBgColor('#ffffff');
      setTextColor('#a17a4a');
    } else {
      setBgColor('#1e1a18');
      setTextColor('#f5e6d3');
    }
  }, [theme]);

  // Calculate approximate contrast ratio (L1/L2 calculation simplified for interactive UI)
  useEffect(() => {
    // Simple hex to RGB conversion
    const hexToRgb = (hex) => {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return { r, g, b };
    };

    const getLuminance = ({ r, g, b }) => {
      const a = [r, g, b].map(v => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
    };

    try {
      const l1 = getLuminance(hexToRgb(bgColor));
      const l2 = getLuminance(hexToRgb(textColor));
      const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      setContrastRatio(parseFloat(ratio.toFixed(2)));
    } catch (e) {
      // fallback
    }
  }, [bgColor, textColor]);

  const triggerScreenReader = () => {
    setSpeakOutput("Screen Reader Voice: 'Warning! Dynamic card heading, font size 14 pixels. Background color slate-900, text color white. Contrast ratio is " + contrastRatio + " to 1. WCAG Double-A and Triple-A standards passed successfully.'");
  };

  // 3. CONVERSATIONAL AI CHAT STATE
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your AI UX Assistant. How can I help you optimize your SaaS product or layout configurations today?' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!inputVal.trim()) return;
    const userMsg = { sender: 'user', text: inputVal };
    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Simulated response timeout
    setTimeout(() => {
      let aiResponseText = "Based on UX best practices, you should adopt a Bento Grid structure for your dashboard analytics, combined with a dark mode base theme to reduce user eye fatigue.";
      if (inputVal.toLowerCase().includes('accessibility')) {
        aiResponseText = "For accessibility compliance, always maintain a contrast ratio above 4.5:1 for standard text (WCAG AA) and use semantic HTML header tags (h1-h6) to support screen readers.";
      } else if (inputVal.toLowerCase().includes('figma')) {
        aiResponseText = "When structuring Figma files, create separate pages for wireframes, component systems, and design tokens to avoid performance bottlenecks and page rendering lag.";
      }
      setMessages(prev => [...prev, { sender: 'ai', text: aiResponseText }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col gap-6 py-6 max-w-7xl mx-auto px-4 md:px-8">
      {/* Selector tab header */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-b pb-5"
        style={{ borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)' }}>
        <div>
          <h1 className="text-2xl font-bold" style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>UX Paradigm Simulators</h1>
          <p className="text-xs mt-1" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>Experience functional usability and accessibility tests in real-time.</p>
        </div>

        <div className="flex p-1.5 rounded-xl border"
          style={{
            backgroundColor: theme === 'light' ? '#ffffff' : 'rgba(8, 7, 6, 0.8)',
            borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)'
          }}
        >
          {[
            { id: 'ia', label: 'Information Architecture', icon: Network },
            { id: 'accessibility', label: 'Accessibility Inspector', icon: Eye },
            { id: 'chat', label: 'Conversational UX AI', icon: MessageSquare }
          ].map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSimulator(item.id)}
                className={`flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all cursor-pointer ${
                  activeSimulator === item.id
                    ? 'bg-[#c5a880] text-black shadow-md'
                    : theme === 'light'
                      ? 'text-gray-600 hover:text-black hover:bg-gray-100'
                      : 'text-gray-400 hover:text-white hover:bg-[#1a1614]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden md:inline">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Simulator viewports */}
      <div className="glass-container rounded-2xl p-6 md:p-8 min-h-[450px] flex flex-col justify-between">
        
        {/* VIEWPORT 1: INFORMATION ARCHITECTURE TREE */}
        {activeSimulator === 'ia' && (
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold flex items-center gap-2" style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>
              <Network className="w-5 h-5 text-[#dfc399]" /> Web Taxonomy Navigation Tree
            </h2>
            <p className="text-xs max-w-xl leading-relaxed mb-4" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>
              Explore how hierarchical folders align web routes. Expanding folders allows developers and search bots to map content paths without index leaks.
            </p>

            <div className="p-6 rounded-xl font-mono text-xs"
              style={{
                backgroundColor: theme === 'light' ? '#ffffff' : 'rgba(8, 7, 6, 0.5)',
                borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.6)',
                color: theme === 'light' ? '#3a322d' : '#d6cfc7'
              }}
            >
              {/* Root Node */}
              <div className="flex items-center gap-2 cursor-pointer py-1" onClick={() => toggleNode('root')}>
                {expandedNodes.root ? <Minus className="w-3.5 h-3.5 text-gray-500" /> : <Plus className="w-3.5 h-3.5 text-gray-500" />}
                <span className="text-[#dfc399] font-bold">/ root (Homepage Index)</span>
              </div>

              {expandedNodes.root && (
                <div className="pl-6 border-l flex flex-col gap-1.5 mt-1"
                  style={{ borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.15)' : 'rgba(255, 255, 255, 0.08)' }}>
                  
                  {/* Dashboard Category */}
                  <div className="flex items-center gap-2 cursor-pointer py-1" onClick={() => toggleNode('dashboard')}>
                    {expandedNodes.dashboard ? <Minus className="w-3.5 h-3.5 text-gray-500" /> : <Plus className="w-3.5 h-3.5 text-gray-500" />}
                    <span className="text-[#c5a880] font-bold">/dashboard (User Portal Panel)</span>
                  </div>

                  {expandedNodes.dashboard && (
                    <div className="pl-6 border-l flex flex-col gap-1.5 mt-1"
                      style={{ borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.15)' : 'rgba(255, 255, 255, 0.08)' }}>
                      <div className="py-0.5" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>&bull; analytics_overview.html (SaaS Chart Stats)</div>
                      
                      {/* Sub-node Analytics */}
                      <div className="flex items-center gap-2 cursor-pointer py-0.5" onClick={() => toggleNode('analytics')}>
                        {expandedNodes.analytics ? <Minus className="w-3.5 h-3.5 text-gray-500" /> : <Plus className="w-3.5 h-3.5 text-gray-500" />}
                        <span className="text-[#c5a880]/80 font-bold">/charts</span>
                      </div>
                      
                      {expandedNodes.analytics && (
                        <div className="pl-6 border-l text-gray-500 flex flex-col gap-1"
                          style={{ borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.15)' : 'rgba(255, 255, 255, 0.08)' }}>
                          <div>&bull; live_database_latency.json</div>
                          <div>&bull; cohort_retention_table.csv</div>
                        </div>
                      )}

                      <div className="py-0.5" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>&bull; component_sandbox.html (Style Sandbox UI)</div>
                    </div>
                  )}

                  {/* Settings Category */}
                  <div className="flex items-center gap-2 cursor-pointer py-1" onClick={() => toggleNode('settings')}>
                    {expandedNodes.settings ? <Minus className="w-3.5 h-3.5 text-gray-500" /> : <Plus className="w-3.5 h-3.5 text-gray-500" />}
                    <span className="text-[#c5a880] font-bold">/settings (Account Preferences)</span>
                  </div>

                  {expandedNodes.settings && (
                    <div className="pl-6 border-l flex flex-col gap-1 mt-1"
                      style={{
                        borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.15)' : 'rgba(255, 255, 255, 0.08)',
                        color: theme === 'light' ? '#706259' : '#9c9087'
                      }}
                    >
                      <div>&bull; profile_avatar_upload.php</div>
                      <div>&bull; security_credentials.aspx</div>
                    </div>
                  )}

                  <div className="py-1" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>&bull; about_credits.html (Chandigarh University details)</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEWPORT 2: ACCESSIBILITY INSPECTOR */}
        {activeSimulator === 'accessibility' && (
          <div className="flex flex-col gap-5">
            <h2 className="text-lg font-bold flex items-center gap-2" style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>
              <Eye className="w-5 h-5 text-[#dfc399]" /> Color Contrast Contrast Testing Module
            </h2>
            <p className="text-xs max-w-xl leading-relaxed" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>
              Adjust background and text colors to test WCAG AAA conformance compliance. Contrast values must exceed 4.5:1 for standard fonts, and 7:1 for AAA layouts.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start mt-2">
              {/* Output Preview */}
              <div className="flex flex-col gap-3">
                <div 
                  className="h-40 rounded-xl flex items-center justify-center p-6 border transition-all"
                  style={{
                    backgroundColor: bgColor,
                    borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.15)' : 'rgba(255, 255, 255, 0.08)'
                  }}
                >
                  <span className="text-base font-bold text-center" style={{ color: textColor }}>
                    Dynamic Sample UI Text (21BCS11812)
                  </span>
                </div>
                
                {speakOutput && (
                  <div className="p-3 border rounded-lg text-xs font-mono leading-relaxed flex items-center gap-2 animate-pulse"
                    style={{
                      backgroundColor: theme === 'light' ? '#ffffff' : '#2a221b',
                      borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.2)' : '#483726',
                      color: theme === 'light' ? '#a17a4a' : '#dfc399'
                    }}
                  >
                    <Volume2 className="w-4 h-4 shrink-0" />
                    <span>{speakOutput}</span>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="flex flex-col gap-4 p-5 rounded-xl border"
                style={{
                  backgroundColor: theme === 'light' ? '#ffffff' : 'rgba(8, 7, 6, 0.4)',
                  borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)'
                }}
              >
                <div className="flex items-center justify-between border-b pb-3"
                  style={{ borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)' }}>
                  <span className="text-xs font-semibold" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>Contrast Score:</span>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold" style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>{contrastRatio} : 1</span>
                    {contrastRatio >= 4.5 ? (
                      <span className="flex items-center gap-0.5 text-[10px] text-teal-400 font-bold bg-[#182321] px-2 py-0.5 rounded border border-[#23423e]">
                        <CheckCircle className="w-3 h-3" /> PASS (AA)
                      </span>
                    ) : (
                      <span className="flex items-center gap-0.5 text-[10px] text-red-400 font-bold bg-red-950/40 px-2 py-0.5 rounded border border-red-900/40">
                        <AlertCircle className="w-3 h-3" /> FAIL
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase font-bold tracking-wider" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>Background Color (Hex)</label>
                  <div className="flex gap-2">
                    <input 
                      type="color" 
                      value={bgColor} 
                      onChange={(e) => setBgColor(e.target.value)} 
                      className="w-10 h-8 rounded border border-gray-800 bg-transparent cursor-pointer"
                    />
                    <input 
                      type="text" 
                      value={bgColor} 
                      onChange={(e) => setBgColor(e.target.value)} 
                      className="flex-grow text-xs px-3 border rounded focus:outline-none"
                      style={{
                        backgroundColor: theme === 'light' ? '#fbfaf8' : '#141210',
                        borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.15)' : 'rgba(255, 255, 255, 0.08)',
                        color: theme === 'light' ? '#3a322d' : 'white'
                      }}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase font-bold tracking-wider" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>Text Color (Hex)</label>
                  <div className="flex gap-2">
                    <input 
                      type="color" 
                      value={textColor} 
                      onChange={(e) => setTextColor(e.target.value)} 
                      className="w-10 h-8 rounded border border-gray-800 bg-transparent cursor-pointer"
                    />
                    <input 
                      type="text" 
                      value={textColor} 
                      onChange={(e) => setTextColor(e.target.value)} 
                      className="flex-grow text-xs px-3 border rounded focus:outline-none"
                      style={{
                        backgroundColor: theme === 'light' ? '#fbfaf8' : '#141210',
                        borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.15)' : 'rgba(255, 255, 255, 0.08)',
                        color: theme === 'light' ? '#3a322d' : 'white'
                      }}
                    />
                  </div>
                </div>

                <button 
                  onClick={triggerScreenReader}
                  className="w-full mt-2 py-2 bg-[#a17a4a] hover:bg-[#b58c5c] text-xs text-black font-semibold rounded flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Volume2 className="w-4 h-4" /> Simulate Screen Reader Speech
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEWPORT 3: CONVERSATIONAL AI CHAT SANDBOX */}
        {activeSimulator === 'chat' && (
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold flex items-center gap-2" style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>
              <Sparkles className="w-5 h-5 text-[#dfc399]" /> Conversational AI UX Assistant
            </h2>
            <p className="text-xs max-w-xl leading-relaxed mb-2" style={{ color: theme === 'light' ? '#706259' : '#9c9087' }}>
              Simulate modern dark-theme chatbot architectures, testing user interfaces and dialogue states.
            </p>

            <div className="rounded-xl overflow-hidden flex flex-col h-[320px] border"
              style={{
                backgroundColor: theme === 'light' ? '#ffffff' : 'rgba(8, 7, 6, 0.6)',
                borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)'
              }}
            >
              {/* Message History */}
              <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-3">
                {messages.map((msg, i) => (
                  <div 
                    key={i} 
                    className="flex flex-col max-w-[80%] p-3 rounded-xl text-xs leading-relaxed border"
                    style={{
                      alignSelf: msg.sender === 'ai' ? 'flex-start' : 'flex-end',
                      backgroundColor: msg.sender === 'ai' 
                        ? (theme === 'light' ? '#fcfbf9' : '#1c1816') 
                        : '#a17a4a',
                      color: msg.sender === 'ai'
                        ? (theme === 'light' ? '#3a322d' : '#d6cfc7')
                        : '#000000',
                      borderColor: msg.sender === 'ai'
                        ? (theme === 'light' ? 'rgba(161, 122, 74, 0.15)' : '#302925')
                        : '#a17a4a',
                      fontWeight: msg.sender === 'user' ? '500' : 'normal'
                    }}
                  >
                    <span className="font-bold text-[9px] uppercase tracking-wider mb-1"
                      style={{
                        color: msg.sender === 'ai'
                          ? (theme === 'light' ? '#706259' : '#9c9087')
                          : '#451a03'
                      }}
                    >
                      {msg.sender === 'ai' ? 'AI Assistant' : 'User (Aman)'}
                    </span>
                    <span>{msg.text}</span>
                  </div>
                ))}
                {isTyping && (
                  <div className="text-[10px] p-2.5 rounded-xl self-start flex items-center gap-1.5 border"
                    style={{
                      backgroundColor: theme === 'light' ? '#fcfbf9' : '#1c1816',
                      borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.15)' : '#302925',
                      color: theme === 'light' ? '#706259' : '#9c9087'
                    }}
                  >
                    <span className="animate-bounce">.</span>
                    <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>.</span>
                    <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>.</span>
                    <span>Assistant typing...</span>
                  </div>
                )}
              </div>

              {/* Suggestions */}
              <div className="flex gap-2 px-4 py-2 border-t overflow-x-auto scrollbar-none"
                style={{
                  borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)',
                  backgroundColor: theme === 'light' ? '#fbfaf8' : 'rgba(8, 7, 6, 0.4)'
                }}
              >
                {[
                  'What is WCAG accessibility?',
                  'How to organize Figma layers?',
                  'UX designs suggestions'
                ].map((sug, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInputVal(sug)}
                    className="text-[10px] px-3 py-1 rounded-full whitespace-nowrap cursor-pointer transition-colors border"
                    style={{
                      backgroundColor: theme === 'light' ? '#ffffff' : '#141210',
                      borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                      color: theme === 'light' ? '#706259' : '#9c9087'
                    }}
                  >
                    {sug}
                  </button>
                ))}
              </div>

              {/* Chat Input */}
              <div className="flex border-t p-2"
                style={{
                  borderColor: theme === 'light' ? 'rgba(161, 122, 74, 0.12)' : 'rgba(35, 31, 29, 0.8)',
                  backgroundColor: theme === 'light' ? '#ffffff' : '#080706'
                }}
              >
                <input
                  type="text"
                  placeholder="Ask about UI/UX principles..."
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-grow bg-transparent text-xs px-3 focus:outline-none"
                  style={{
                    color: theme === 'light' ? '#3a322d' : 'white',
                  }}
                />
                <button
                  onClick={handleSendMessage}
                  className="p-2 bg-[#a17a4a] hover:bg-[#b58c5c] text-black rounded-lg cursor-pointer transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
