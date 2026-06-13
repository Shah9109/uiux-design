import React, { useState } from 'react';
import { Search, Sparkles, Layout, Compass, ExternalLink } from 'lucide-react';

const UI_STYLES = [
  { id: 'flat', name: 'Flat Design', type: 'ui', desc: 'Minimalist look using simple colors and no heavy shadows.', features: ['Zero depth/gradients', 'Solid accent colors', 'Clean typography'], examples: 'Early Google Material, modern flat webs.' },
  { id: 'skeuo', name: 'Skeuomorphism', type: 'ui', desc: 'Imitates real-world textures, realistic buttons, and detailed bevels.', features: ['Leather/wood textures', 'Raised glossy buttons', 'Realistic drop shadows'], examples: 'Early iOS app designs.' },
  { id: 'neu', name: 'Neumorphism', type: 'ui', desc: 'Soft UI using inset and outset double-shadows to look like extrusions.', features: ['Double soft shadows', 'Raised/sunken elements', 'Monochromatic tones'], examples: 'Smart home apps, calculators.' },
  { id: 'glass', name: 'Glassmorphism', type: 'ui', desc: 'Frosted glass look with transparency, borders, and background blurs.', features: ['Backdrop-filter blur', 'Multi-layer transparency', 'Thin light borders'], examples: 'SaaS dashboards, tech startups.', trend: true },
  { id: 'clay', name: 'Claymorphism', type: 'ui', desc: 'Playful soft 3D look with highly rounded corners and inner shadows.', features: ['Highly rounded corners', 'Light inner shadow glow', 'Vibrant pastel colors'], examples: 'Creative apps, landing pages.' },
  { id: 'material', name: 'Material Design', type: 'ui', desc: 'Google design system focusing on paper sheet layering and motion.', features: ['Consistent guidelines', 'Grid-based system', 'Ripple tap animations'], examples: 'Android applications.' },
  { id: 'bento', name: 'Bento UI', type: 'ui', desc: 'Grid-based card layouts grouping information into clean modules.', features: ['Modular card grids', 'Varying card sizes', 'AI dashboard blocks'], examples: 'Apple landing pages, AI tools.', trend: true },
  { id: 'liq-glass', name: 'Liquid Glass UI', type: 'ui', desc: 'Futuristic glass effect with light refraction, glow, and animations.', features: ['Light refraction shaders', 'Bending backgrounds', 'VisionOS glass look'], examples: 'Futuristic spatial dashboards.', trend: true },
  { id: 'brutalist', name: 'Brutalist UI', type: 'ui', desc: 'Raw, unpolished layouts with thick borders, bold headers, and high contrast.', features: ['Thick solid borders (4px)', 'Asymmetrical grid offsets', 'Neon colors (#FFFF00)'], examples: 'Portfolio websites, agency blogs.' },
  { id: 'minimalist', name: 'Minimalist UI', type: 'ui', desc: 'Focus on content and negative space, eliminating unnecessary layout decorations.', features: ['Generous white space', 'Strict typographic hierarchy', 'Limited color palette'], examples: 'Business portfolios, luxury brands.' },
  { id: '3d-ui', name: '3D UI', type: 'ui', desc: 'Incorporating interactive 3D elements and realistic lighting.', features: ['WebGL canvas layers', 'Parallax tilt elements', 'Floating depth grids'], examples: 'Product catalog showcases.' },
  { id: 'cyberpunk', name: 'Cyberpunk / HUD UI', type: 'ui', desc: 'Sci-fi console aesthetic with neon lines, scanning patterns, and dark overlays.', features: ['Neon glows & outlines', 'Faux coordinate charts', 'Terminal prompt widgets'], examples: 'Gaming overlays, dashboard logs.' },
  { id: 'dark-mode', name: 'Dark Mode UI', type: 'ui', desc: 'Dark background rendering optimized for eye strain and screen power savings.', features: ['Charcoal/navy base tones', 'High-contrast text labels', 'Luminous green/purple cues'], examples: 'Spotify, Discord, GitHub.', trend: true },
  { id: 'ai-saas', name: 'AI SaaS UI', type: 'ui', desc: '2026 flagship style combining Bento cards, glass nodes, and AI prompts.', features: ['Floating prompt bars', 'Glass charts, dark backdrops', 'Interactive prompt blocks'], examples: 'OpenAI, Notion AI, Perplexity.', trend: true }
];

const UX_TYPES = [
  { id: 'ia', name: 'Information Architecture (IA)', type: 'ux', desc: 'Organizing and structuring website content so information is easy to find.', features: ['Deep nested menu schemas', 'Clean structural index', 'Dynamic search taxonomy'], goal: 'Make database content discoverable.' },
  { id: 'ixd', name: 'Interaction Design (IxD)', type: 'ux', desc: 'Designing the behavioral flow of interactive elements on the screen.', features: ['Hover animations', 'Swipe gestures', 'Drag & drop layouts'], goal: 'Make interaction models intuitive.' },
  { id: 'research', name: 'User Research UX', desc: 'Gathering feedback and observing user trends before layout design.', features: ['Participant interviews', 'Usability questionnaires', 'Heatmap click tracking'], goal: 'Identify user pain points.' },
  { id: 'visual-ux', name: 'Visual Experience UX', desc: 'Using layout styles and branding to build emotional user connections.', features: ['Emotional color schemes', 'Consistent typography sizing', 'Brand styling guidelines'], goal: 'Evoke confidence and trust.' },
  { id: 'usability', name: 'Usability UX', desc: 'Testing interface flow to ensure users can complete tasks efficiently.', features: ['Friction-less forms', 'Shorter checkout paths', 'Clear navigation steps'], goal: 'Minimize task dropout rates.' },
  { id: 'access', name: 'Accessibility UX', desc: 'Ensuring digital products work for everyone, including users with disabilities.', features: ['Screen reader labels', 'AAA contrast ratios', 'Full keyboard navigation'], goal: 'Ensure digital inclusion.', trend: true },
  { id: 'mobile-ux', name: 'Mobile UX', desc: 'Designing interface layouts optimized specifically for mobile screens and thumbs.', features: ['Thumb-zone button placement', 'Bottom tab bar shortcuts', 'Fast lightweight images'], goal: 'Fast, on-the-go interactions.' },
  { id: 'web-ux', name: 'Web UX', desc: 'Structuring desktop browser interfaces to maximize search discoverability and conversion.', features: ['F-pattern visual headers', 'High-impact CTA blocks', 'Grid-based layouts'], goal: 'Drive page conversions.' },
  { id: 'product-ux', name: 'Product UX', desc: 'Managing the end-to-end user experience of digital application products.', features: ['Journey map logs', 'Continuous A/B design tests', 'Feature adoption logs'], goal: 'Increase user retention.' },
  { id: 'service-ux', name: 'Service UX', desc: 'Designing experience flows across physical service and app touchpoints.', features: ['Food delivery order logs', 'GPS driver tracking maps', 'Help desks integration'], goal: 'Streamline customer journeys.' },
  { id: 'cx', name: 'Conversational UX (CX)', desc: 'Designing natural speech and chatbot user flows.', features: ['Autocomplete prompt suggestions', 'Chat message bubbles', 'Audio speech buttons'], goal: 'Simulate natural discussions.', trend: true },
  { id: 'game-ux', name: 'Gaming UX', desc: 'Designing layout widgets and systems specifically for gamer feedback loops.', features: ['Interactive HUD meters', 'Onboarding tutorial steps', 'Reward animation displays'], goal: 'Increase player engagement.' },
  { id: 'ecom-ux', name: 'E-Commerce UX', desc: 'Optimizing product discovery and buying loops to increase checkout rates.', features: ['Product search filters', 'Express checkout forms', 'Rating stars sections'], goal: 'Reduce abandoned shopping carts.' },
  { id: 'saas-ux', name: 'SaaS UX', desc: 'Optimizing work boards, dashboards, and data visualization tools for speed.', features: ['Drag-and-drop kanban boards', 'Dynamic charts & tables', 'Collapsible nav drawers'], goal: 'Maximize work efficiency.' },
  { id: 'ai-ux', name: 'AI UX', desc: 'Designing interfaces optimized for human-to-AI collaboration.', features: ['Prompt templates shortcuts', 'Iterative prompt outputs', 'Inline AI text adjustments'], goal: 'Smooth AI assist workflows.', trend: true }
];

export default function Dashboard({ onSelectCard, theme }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredItems = [
    ...UI_STYLES.map(x => ({ ...x, category: 'ui' })),
    ...UX_TYPES.map(x => ({ ...x, category: 'ux' }))
  ].filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || 
                       (activeTab === 'ui' && item.category === 'ui') || 
                       (activeTab === 'ux' && item.category === 'ux') ||
                       (activeTab === 'trend' && item.trend);
    return matchesSearch && matchesTab;
  });

  return (
    <div className="flex flex-col gap-6 py-6 max-w-7xl mx-auto px-4 md:px-8">
      {/* Hero Banner */}
      <div className="relative glass-container p-6 md:p-8 rounded-2xl overflow-hidden flex flex-col gap-3">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#a17a4a]/8 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#dfc399]/6 rounded-full blur-3xl -ml-20 -mb-20"></div>
        
        <div className="flex items-center gap-2 text-[#a17a4a] font-semibold text-sm uppercase tracking-wider dark:text-[#dfc399]">
          <Sparkles className="w-4 h-4 animate-pulse" /> 2026 UI/UX Showcase Directory
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight" style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>
          Visualizing UI Styles & UX Principles
        </h1>
        <p className="text-gray-500 max-w-2xl text-sm md:text-base leading-relaxed dark:text-gray-400">
          Explore the directory of visual interface aesthetics and functional design paradigms. Click on any card below to launch interactive previews and code builders.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        {/* Navigation Tabs */}
        <div className="flex gap-1 bg-gray-950/5 p-1.5 rounded-xl border border-gray-800/10 w-full sm:w-auto overflow-x-auto dark:bg-gray-950/80 dark:border-gray-800/80">
          {[
            { id: 'all', label: 'All Styles' },
            { id: 'ui', label: 'UI Aesthetics' },
            { id: 'ux', label: 'UX Principles' },
            { id: 'trend', label: '2026 Trends' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#c5a880] text-black shadow-md'
                  : theme === 'light'
                    ? 'text-gray-600 hover:text-black hover:bg-gray-200'
                    : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            placeholder="Search UI/UX directory..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-800/12 rounded-xl text-sm text-black focus:outline-none focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880] placeholder-gray-400 transition-all dark:bg-gray-950/80 dark:border-gray-850 dark:text-white dark:placeholder-gray-500"
          />
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredItems.map(item => (
          <div
            key={item.id}
            onClick={() => onSelectCard(item)}
            className="group relative clay-card p-5 flex flex-col justify-between cursor-pointer overflow-hidden min-h-[170px]"
          >
            {/* Background Glow on Hover */}
            <div className="absolute inset-0 bg-radial from-[#dfc399]/0 via-[#dfc399]/0 to-[#dfc399]/0 group-hover:from-[#dfc399]/4 group-hover:to-[#dfc399]/0 transition-all duration-300"></div>
            
            <div className="flex flex-col gap-2 relative z-10">
              <div className="flex items-center justify-between">
                <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full ${
                  item.category === 'ui' 
                    ? 'bg-[#2a221b]/80 text-[#a17a4a] border border-[#a17a4a]/20 dark:bg-[#2a221b] dark:text-[#dfc399] dark:border-[#483726]' 
                    : 'bg-[#182321]/80 text-teal-600 border border-teal-600/20 dark:bg-[#182321] dark:text-teal-400 dark:border-[#23423e]'
                }`}>
                  {item.category === 'ui' ? 'UI Style' : 'UX Paradigm'}
                </span>
                
                {item.trend && (
                  <span className="flex items-center gap-1 text-[10px] text-amber-600 font-bold bg-amber-950/5 px-2 py-0.5 rounded-full border border-amber-900/10 dark:text-amber-400 dark:bg-amber-950/30 dark:border-amber-900/40">
                    <Sparkles className="w-3.5 h-3.5" /> Trend
                  </span>
                )}
              </div>
              
              <h2 className="text-lg font-bold group-hover:text-[#a17a4a] dark:group-hover:text-[#dfc399] transition-colors mt-2 font-sans" style={{ color: theme === 'light' ? '#3a322d' : 'white' }}>
                {item.name}
              </h2>
              <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 dark:text-gray-400">
                {item.desc}
              </p>
            </div>
            
            <div className="flex items-center justify-between mt-4 border-t border-gray-800/10 dark:border-[#1c1816] pt-3 relative z-10">
              <div className="flex gap-1.5 overflow-hidden">
                {item.features.slice(0, 2).map((feat, i) => (
                  <span key={i} className="text-[10px] text-gray-400 bg-gray-100 dark:bg-gray-950/40 px-2 py-0.5 rounded border border-gray-200 dark:border-gray-900 dark:text-gray-500">
                    {feat}
                  </span>
                ))}
              </div>
              
              <span className="text-[10px] text-[#a17a4a] dark:text-[#c5a880] flex items-center gap-1 group-hover:underline font-semibold">
                Try Sandbox <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </div>
        ))}
      </div>
      
      {filteredItems.length === 0 && (
        <div className="text-center py-12 glass-container rounded-xl">
          <Compass className="w-8 h-8 text-gray-600 mx-auto mb-2" />
          <p className="text-gray-400 text-sm">No UI styles or UX principles found matching "{searchQuery}"</p>
        </div>
      )}
    </div>
  );
}
