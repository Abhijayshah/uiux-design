export const UI_STYLES = [
  {
    id: 'flat',
    name: 'Flat Design',
    type: 'ui',
    desc: 'Minimalist look using simple colors and no heavy shadows.',
    features: ['Zero depth/gradients', 'Solid accent colors', 'Clean typography'],
    examples: 'Early Google Material, modern flat webs.',
    swatch: { bg: '#ffffff', border: '#111111', accent: '#111111' }
  },
  {
    id: 'skeuo',
    name: 'Skeuomorphism',
    type: 'ui',
    desc: 'Imitates real-world textures, realistic buttons, and detailed bevels.',
    features: ['Leather/wood textures', 'Raised glossy buttons', 'Realistic drop shadows'],
    examples: 'Early iOS app designs.',
    swatch: { bg: '#efe4d7', border: '#b69f88', accent: '#a17a4a' }
  },
  {
    id: 'neu',
    name: 'Neumorphism',
    type: 'ui',
    desc: 'Soft UI using inset and outset double-shadows to look like extrusions.',
    features: ['Double soft shadows', 'Raised/sunken elements', 'Monochromatic tones'],
    examples: 'Smart home apps, calculators.',
    swatch: { bg: '#e8e2d5', border: '#d1c8b6', accent: '#5a4e42' }
  },
  {
    id: 'glass',
    name: 'Glassmorphism',
    type: 'ui',
    desc: 'Frosted glass look with transparency, borders, and background blurs.',
    features: ['Backdrop-filter blur', 'Multi-layer transparency', 'Thin light borders'],
    examples: 'SaaS dashboards, tech startups.',
    trend: true,
    swatch: { bg: 'rgba(255,255,255,0.45)', border: 'rgba(161,122,74,0.35)', accent: '#c5a880' }
  },
  {
    id: 'clay',
    name: 'Claymorphism',
    type: 'ui',
    desc: 'Playful soft 3D look with highly rounded corners and inner shadows.',
    features: ['Highly rounded corners', 'Light inner shadow glow', 'Vibrant pastel colors'],
    examples: 'Creative apps, landing pages.',
    swatch: { bg: '#ffebe8', border: '#f4c7bc', accent: '#c97a53' }
  },
  {
    id: 'material',
    name: 'Material Design',
    type: 'ui',
    desc: 'Google design system focusing on paper sheet layering and motion.',
    features: ['Consistent guidelines', 'Grid-based system', 'Ripple tap animations'],
    examples: 'Android applications.',
    swatch: { bg: '#ffffff', border: '#e5e7eb', accent: '#a17a4a' }
  },
  {
    id: 'bento',
    name: 'Bento UI',
    type: 'ui',
    desc: 'Grid-based card layouts grouping information into clean modules.',
    features: ['Modular card grids', 'Varying card sizes', 'AI dashboard blocks'],
    examples: 'Apple landing pages, AI tools.',
    trend: true,
    swatch: { bg: '#181513', border: '#322b26', accent: '#dfc399' }
  },
  {
    id: 'liq-glass',
    name: 'Liquid Glass UI',
    type: 'ui',
    desc: 'Futuristic glass effect with light refraction, glow, and animations.',
    features: ['Light refraction shaders', 'Bending backgrounds', 'VisionOS glass look'],
    examples: 'Futuristic spatial dashboards.',
    trend: true,
    swatch: { bg: 'rgba(223,195,153,0.18)', border: 'rgba(255,255,255,0.4)', accent: '#dfc399' }
  },
  {
    id: 'brutalist',
    name: 'Brutalist UI',
    type: 'ui',
    desc: 'Raw, unpolished layouts with thick borders, bold headers, and high contrast.',
    features: ['Thick solid borders (4px)', 'Asymmetrical grid offsets', 'Neon colors (#FFFF00)'],
    examples: 'Portfolio websites, agency blogs.',
    swatch: { bg: '#fcf7ee', border: '#000000', accent: '#dfc399' }
  },
  {
    id: 'minimalist',
    name: 'Minimalist UI',
    type: 'ui',
    desc: 'Focus on content and negative space, eliminating unnecessary layout decorations.',
    features: ['Generous white space', 'Strict typographic hierarchy', 'Limited color palette'],
    examples: 'Business portfolios, luxury brands.',
    swatch: { bg: '#fcfbf9', border: '#e6e2dc', accent: '#171717' }
  },
  {
    id: '3d-ui',
    name: '3D UI',
    type: 'ui',
    desc: 'Incorporating interactive 3D elements and realistic lighting.',
    features: ['WebGL canvas layers', 'Parallax tilt elements', 'Floating depth grids'],
    examples: 'Product catalog showcases.',
    swatch: { bg: '#1c1816', border: '#6e563a', accent: '#e5b97b' }
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk / HUD UI',
    type: 'ui',
    desc: 'Sci-fi console aesthetic with neon lines, scanning patterns, and dark overlays.',
    features: ['Neon glows & outlines', 'Faux coordinate charts', 'Terminal prompt widgets'],
    examples: 'Gaming overlays, dashboard logs.',
    swatch: { bg: '#09090b', border: '#dfc399', accent: '#dfc399' }
  },
  {
    id: 'dark-mode',
    name: 'Dark Mode UI',
    type: 'ui',
    desc: 'Dark background rendering optimized for eye strain and screen power savings.',
    features: ['Charcoal/navy base tones', 'High-contrast text labels', 'Luminous green/purple cues'],
    examples: 'Spotify, Discord, GitHub.',
    trend: true,
    swatch: { bg: '#0f0d0c', border: '#2d2622', accent: '#dfc399' }
  },
  {
    id: 'ai-saas',
    name: 'AI SaaS UI',
    type: 'ui',
    desc: '2026 flagship style combining Bento cards, glass nodes, and AI prompts.',
    features: ['Floating prompt bars', 'Glass charts, dark backdrops', 'Interactive prompt blocks'],
    examples: 'OpenAI, Notion AI, Perplexity.',
    trend: true,
    swatch: { bg: '#151210', border: '#463728', accent: '#c97a53' }
  }
];

export const UX_TYPES = [
  { id: 'ia', name: 'Information Architecture (IA)', type: 'ux', simulatorTab: 'ia', desc: 'Organizing and structuring website content so information is easy to find.', features: ['Deep nested menu schemas', 'Clean structural index', 'Dynamic search taxonomy'], goal: 'Make database content discoverable.' },
  { id: 'ixd', name: 'Interaction Design (IxD)', type: 'ux', simulatorTab: 'ia', desc: 'Designing the behavioral flow of interactive elements on the screen.', features: ['Hover animations', 'Swipe gestures', 'Drag & drop layouts'], goal: 'Make interaction models intuitive.' },
  { id: 'research', name: 'User Research UX', type: 'ux', simulatorTab: 'accessibility', desc: 'Gathering feedback and observing user trends before layout design.', features: ['Participant interviews', 'Usability questionnaires', 'Heatmap click tracking'], goal: 'Identify user pain points.' },
  { id: 'visual-ux', name: 'Visual Experience UX', type: 'ux', simulatorTab: 'accessibility', desc: 'Using layout styles and branding to build emotional user connections.', features: ['Emotional color schemes', 'Consistent typography sizing', 'Brand styling guidelines'], goal: 'Evoke confidence and trust.' },
  { id: 'usability', name: 'Usability UX', type: 'ux', simulatorTab: 'accessibility', desc: 'Testing interface flow to ensure users can complete tasks efficiently.', features: ['Friction-less forms', 'Shorter checkout paths', 'Clear navigation steps'], goal: 'Minimize task dropout rates.' },
  { id: 'access', name: 'Accessibility UX', type: 'ux', simulatorTab: 'accessibility', desc: 'Ensuring digital products work for everyone, including users with disabilities.', features: ['Screen reader labels', 'AAA contrast ratios', 'Full keyboard navigation'], goal: 'Ensure digital inclusion.', trend: true },
  { id: 'mobile-ux', name: 'Mobile UX', type: 'ux', simulatorTab: 'ia', desc: 'Designing interface layouts optimized specifically for mobile screens and thumbs.', features: ['Thumb-zone button placement', 'Bottom tab bar shortcuts', 'Fast lightweight images'], goal: 'Fast, on-the-go interactions.' },
  { id: 'web-ux', name: 'Web UX', type: 'ux', simulatorTab: 'ia', desc: 'Structuring desktop browser interfaces to maximize search discoverability and conversion.', features: ['F-pattern visual headers', 'High-impact CTA blocks', 'Grid-based layouts'], goal: 'Drive page conversions.' },
  { id: 'product-ux', name: 'Product UX', type: 'ux', simulatorTab: 'chat', desc: 'Managing the end-to-end user experience of digital application products.', features: ['Journey map logs', 'Continuous A/B design tests', 'Feature adoption logs'], goal: 'Increase user retention.' },
  { id: 'service-ux', name: 'Service UX', type: 'ux', simulatorTab: 'ia', desc: 'Designing experience flows across physical service and app touchpoints.', features: ['Food delivery order logs', 'GPS driver tracking maps', 'Help desks integration'], goal: 'Streamline customer journeys.' },
  { id: 'cx', name: 'Conversational UX (CX)', type: 'ux', simulatorTab: 'chat', desc: 'Designing natural speech and chatbot user flows.', features: ['Autocomplete prompt suggestions', 'Chat message bubbles', 'Audio speech buttons'], goal: 'Simulate natural discussions.', trend: true },
  { id: 'game-ux', name: 'Gaming UX', type: 'ux', simulatorTab: 'chat', desc: 'Designing layout widgets and systems specifically for gamer feedback loops.', features: ['Interactive HUD meters', 'Onboarding tutorial steps', 'Reward animation displays'], goal: 'Increase player engagement.' },
  { id: 'ecom-ux', name: 'E-Commerce UX', type: 'ux', simulatorTab: 'ia', desc: 'Optimizing product discovery and buying loops to increase checkout rates.', features: ['Product search filters', 'Express checkout forms', 'Rating stars sections'], goal: 'Reduce abandoned shopping carts.' },
  { id: 'saas-ux', name: 'SaaS UX', type: 'ux', simulatorTab: 'ia', desc: 'Optimizing work boards, dashboards, and data visualization tools for speed.', features: ['Drag-and-drop kanban boards', 'Dynamic charts & tables', 'Collapsible nav drawers'], goal: 'Maximize work efficiency.' },
  { id: 'ai-ux', name: 'AI UX', type: 'ux', simulatorTab: 'chat', desc: 'Designing interfaces optimized for human-to-AI collaboration.', features: ['Prompt templates shortcuts', 'Iterative prompt outputs', 'Inline AI text adjustments'], goal: 'Smooth AI assist workflows.', trend: true }
];
