import { useMemo, useState } from 'react';
import {
  Sliders,
  Info,
  Cpu,
  CheckCircle,
  Heart,
  BarChart2,
  ShieldCheck,
  Lock,
  User,
  Monitor,
  Tablet,
  Smartphone,
  Sparkles
} from 'lucide-react';
import { UI_STYLES } from '../data/designSystems';
import DisplayAd from './ads/DisplayAd';

const VIEWPORT_MODES = [
  { id: 'desktop', label: 'Desktop', icon: Monitor, maxWidthClass: 'max-w-2xl' },
  { id: 'tablet', label: 'Tablet', icon: Tablet, maxWidthClass: 'max-w-md' },
  { id: 'mobile', label: 'Mobile', icon: Smartphone, maxWidthClass: 'max-w-[340px]' }
];

const ANALYTICS_SERIES = {
  '24h': { latency: '12.5 ms', sessions: '1,894', build: 'PASS' },
  '7d': { latency: '14.1 ms', sessions: '11,420', build: 'PASS' },
  '30d': { latency: '15.8 ms', sessions: '48,910', build: '99.9%' }
};

export default function UIPlayground({
  selectedStyle = 'glass',
  onSelectStyle,
  theme
}) {
  const [localStyle, setLocalStyle] = useState(selectedStyle);
  const activeStyleId = onSelectStyle ? selectedStyle : localStyle;
  const setActiveStyleId = onSelectStyle || setLocalStyle;

  const [dummyPage, setDummyPage] = useState('home');
  const [viewportMode, setViewportMode] = useState('desktop');

  // Interactive mockup state
  const [emailInput, setEmailInput] = useState('');
  const [newsletterAlert, setNewsletterAlert] = useState('');
  const [username, setUsername] = useState('AbhijayShah');
  const [rollNumber, setRollNumber] = useState('VIT Bhopal University');
  const [loginAlert, setLoginAlert] = useState('');
  const [timeframe, setTimeframe] = useState('24h');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Validate Figma Layout grids', completed: true },
    { id: 2, text: 'Calibrate Claymorphic inset depth shadows', completed: false },
    { id: 3, text: 'Deploy Cupertino design specifications', completed: false }
  ]);
  const [likedCards, setLikedCards] = useState({ card1: false, card2: false });

  const activeStyleMeta = useMemo(
    () => UI_STYLES.find((s) => s.id === activeStyleId) || UI_STYLES[3],
    [activeStyleId]
  );

  const activeViewport = useMemo(
    () => VIEWPORT_MODES.find((v) => v.id === viewportMode) || VIEWPORT_MODES[0],
    [viewportMode]
  );

  const completedTasksCount = tasks.filter((t) => t.completed).length;

  const getContainerStyle = () => {
    const isLight = theme === 'light';
    switch (activeStyleId) {
      case 'flat':
        return {
          className:
            'bg-white border-2 border-black rounded-none shadow-none text-black p-5 sm:p-6 w-full transition-all duration-200',
          style: {}
        };
      case 'skeuo':
        return {
          className:
            'bg-linear-to-b from-[#faf5f0] to-[#e4d5c9] rounded-2xl border border-[#bfae9e] text-[#3a322d] p-5 sm:p-6 w-full transition-all duration-200',
          style: {
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.85), 0 12px 26px rgba(120,88,52,0.18)'
          }
        };
      case 'neu':
        return {
          className: 'rounded-[28px] border-none p-5 sm:p-6 w-full transition-all duration-200',
          style: {
            backgroundColor: isLight ? '#ece6da' : '#1d1916',
            color: isLight ? '#3a322d' : '#e6dfd7',
            boxShadow: isLight
              ? '9px 9px 18px #cfc8ba, -9px -9px 18px #ffffff'
              : '9px 9px 18px #0c0a09, -9px -9px 18px #2e2823'
          }
        };
      case 'glass':
        return {
          className:
            'backdrop-blur-md rounded-2xl border p-5 sm:p-6 w-full transition-all duration-200',
          style: {
            backgroundColor: isLight ? 'rgba(255, 255, 255, 0.58)' : 'rgba(255, 255, 255, 0.08)',
            borderColor: isLight ? 'rgba(161, 122, 74, 0.22)' : 'rgba(255, 255, 255, 0.16)',
            boxShadow: isLight
              ? '0 16px 36px rgba(84, 64, 42, 0.1)'
              : '0 18px 40px rgba(0, 0, 0, 0.45)',
            color: isLight ? '#26201c' : '#f7f3ed'
          }
        };
      case 'clay':
        return {
          className:
            'rounded-[32px] border-none p-5 sm:p-6 text-[#4e3422] w-full transition-all duration-200',
          style: {
            backgroundColor: '#ffebe8',
            boxShadow:
              'inset -6px -6px 12px rgba(185, 95, 55, 0.18), inset 6px 6px 12px rgba(255, 255, 255, 0.95), 0 12px 26px rgba(185, 95, 55, 0.14)'
          }
        };
      case 'material':
        return {
          className:
            'bg-white rounded-xl border border-gray-100 text-gray-800 p-5 sm:p-6 w-full transition-all duration-200',
          style: {
            boxShadow:
              '0 3px 5px -1px rgba(0,0,0,0.12), 0 6px 10px 0 rgba(0,0,0,0.08), 0 1px 18px 0 rgba(0,0,0,0.06)'
          }
        };
      case 'bento':
        return {
          className:
            'bg-[#151210] border border-[#2f2823] rounded-3xl text-[#f3ede5] p-5 sm:p-6 w-full transition-all duration-200',
          style: {
            boxShadow: '0 16px 36px rgba(0, 0, 0, 0.35)'
          }
        };
      case 'liq-glass':
        return {
          className:
            'backdrop-blur-xl rounded-3xl border p-5 sm:p-6 w-full transition-all duration-200',
          style: {
            background: isLight
              ? 'linear-gradient(135deg, rgba(255,255,255,0.72), rgba(247,239,226,0.48))'
              : 'linear-gradient(135deg, rgba(255,255,255,0.14), rgba(223,195,153,0.06))',
            borderColor: isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.24)',
            boxShadow: isLight
              ? '0 12px 32px rgba(161, 122, 74, 0.14), inset 0 1px 2px rgba(255,255,255,0.9)'
              : '0 0 36px rgba(223,195,153,0.14), inset 0 1px 2px rgba(255,255,255,0.4)',
            color: isLight ? '#26201c' : '#ffffff'
          }
        };
      case 'brutalist':
        return {
          className:
            'bg-[#fcf7ee] border-[3px] border-black rounded-none text-black p-5 sm:p-6 w-full transition-all duration-200',
          style: {
            boxShadow: '6px 6px 0 #000000'
          }
        };
      case 'minimalist':
        return {
          className:
            'bg-[#fcfbf9] rounded-none border border-neutral-200 text-neutral-900 p-6 sm:p-8 w-full transition-all duration-200 tracking-tight',
          style: {}
        };
      case '3d-ui':
        return {
          className:
            'rounded-2xl border p-5 sm:p-6 w-full transition-all duration-200 text-[#f5efe8]',
          style: {
            background: 'linear-gradient(145deg, #241f1b 0%, #14110f 100%)',
            borderColor: 'rgba(223, 195, 153, 0.28)',
            boxShadow:
              '0 22px 45px rgba(0, 0, 0, 0.45), 0 4px 0 #4d3b29, inset 0 1px 0 rgba(255, 255, 255, 0.16)',
            transform: 'perspective(1100px) rotateX(1deg)'
          }
        };
      case 'cyberpunk':
        return {
          className:
            'bg-[#070708] border border-[#dfc399] rounded-none text-[#dfc399] p-5 sm:p-6 w-full font-mono transition-all duration-200',
          style: {
            boxShadow: '0 0 18px rgba(223, 195, 153, 0.2), inset 0 0 24px rgba(223, 195, 153, 0.05)'
          }
        };
      case 'dark-mode':
        return {
          className:
            'bg-[#0f0d0c] border border-[#27221f] rounded-2xl text-[#e2dad1] p-5 sm:p-6 w-full transition-all duration-200',
          style: {
            boxShadow: '0 14px 32px rgba(0, 0, 0, 0.45)'
          }
        };
      case 'ai-saas':
        return {
          className:
            'rounded-3xl border p-5 sm:p-6 w-full transition-all duration-200 text-[#f4eee6]',
          style: {
            background:
              'radial-gradient(circle at top right, rgba(201, 122, 83, 0.16), transparent 45%), #141110',
            borderColor: 'rgba(223, 195, 153, 0.2)',
            boxShadow: '0 18px 44px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08)'
          }
        };
      default:
        return {
          className: 'bg-white text-black rounded-xl border p-6 w-full',
          style: {}
        };
    }
  };

  const getButtonStyle = (primary = true) => {
    const isLight = theme === 'light';
    const base = 'px-3 py-1.5 text-xs font-semibold cursor-pointer transition-all duration-150 ';
    switch (activeStyleId) {
      case 'flat':
        return (
          base +
          (primary
            ? 'bg-black text-white border border-black rounded-none hover:bg-neutral-800'
            : 'bg-[#e5dfd9] text-black border border-black rounded-none hover:bg-neutral-200')
        );
      case 'skeuo':
        return (
          base +
          (primary
            ? 'bg-linear-to-b from-[#dfc399] to-[#c5a880] border border-[#a17a4a] text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_4px_rgba(0,0,0,0.18)] rounded-lg active:scale-95'
            : 'bg-linear-to-b from-[#ffffff] to-[#e5dfd9] border border-[#bfae9e] text-gray-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_2px_4px_rgba(0,0,0,0.06)] rounded-lg active:scale-95')
        );
      case 'neu':
        return (
          base +
          (isLight
            ? primary
              ? 'shadow-[3px_3px_6px_#c9c2b4,-3px_-3px_6px_#ffffff] bg-[#ece6da] text-[#3a322d] rounded-xl active:shadow-[inset_2px_2px_4px_#c9c2b4,inset_-2px_-2px_4px_#ffffff]'
              : 'shadow-[inset_2px_2px_4px_#c9c2b4,inset_-2px_-2px_4px_#ffffff] bg-[#ece6da] text-[#6d6055] rounded-xl'
            : primary
              ? 'shadow-[3px_3px_6px_#0b0908,-3px_-3px_6px_#2e2823] bg-[#1d1916] text-[#dfc399] rounded-xl'
              : 'shadow-[inset_2px_2px_4px_#0b0908,inset_-2px_-2px_4px_#2e2823] bg-[#1d1916] text-[#a79b8e] rounded-xl')
        );
      case 'glass':
        return (
          base +
          (primary
            ? 'bg-[#c5a880] text-[#171412] border border-white/25 rounded-xl shadow-md hover:bg-[#b89a70] active:scale-95'
            : isLight
              ? 'bg-black/5 text-[#26201c] border border-black/15 rounded-xl hover:bg-black/10 active:scale-95'
              : 'bg-white/10 text-white border border-white/20 rounded-xl hover:bg-white/20 active:scale-95')
        );
      case 'clay':
        return (
          base +
          (primary
            ? 'bg-[#c97a53] text-white shadow-[inset_-3px_-3px_6px_rgba(0,0,0,0.16),inset_3px_3px_6px_rgba(255,255,255,0.4),0_5px_15px_rgba(201,122,83,0.28)] rounded-2xl hover:scale-[1.02] active:scale-95'
            : 'bg-[#ffd8cc] text-[#6d3318] shadow-[inset_-3px_-3px_6px_rgba(0,0,0,0.06),inset_3px_3px_6px_rgba(255,255,255,0.65)] rounded-2xl hover:scale-[1.02] active:scale-95')
        );
      case 'material':
        return (
          base +
          (primary
            ? 'bg-[#a17a4a] hover:bg-[#8e6a3e] text-white rounded-md shadow-sm hover:shadow-md active:scale-95'
            : 'bg-transparent text-[#a17a4a] hover:bg-[#a17a4a]/10 rounded-md border border-[#a17a4a]/30')
        );
      case 'bento':
        return (
          base +
          (primary
            ? 'bg-[#dfc399] text-[#151210] rounded-xl hover:bg-[#d4b689] active:scale-95'
            : 'bg-[#25201c] text-[#f3ede5] rounded-xl border border-white/10 hover:bg-[#312a25] active:scale-95')
        );
      case 'liq-glass':
        return (
          base +
          (primary
            ? 'bg-linear-to-tr from-[#dfc399] to-[#a17a4a] text-[#171412] rounded-full shadow-[0_0_16px_rgba(223,195,153,0.35)] active:scale-95'
            : isLight
              ? 'bg-white/75 text-[#26201c] rounded-full border border-black/15 hover:bg-white active:scale-95'
              : 'bg-white/12 text-white rounded-full border border-white/25 hover:bg-white/20 active:scale-95')
        );
      case 'brutalist':
        return (
          base +
          (primary
            ? 'bg-[#dfc399] text-black border-2 border-black rounded-none shadow-[2px_2px_0_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
            : 'bg-white text-black border-2 border-black rounded-none shadow-[2px_2px_0_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none')
        );
      case 'minimalist':
        return (
          base +
          (primary
            ? 'bg-neutral-900 text-white hover:bg-neutral-700 rounded-none border border-neutral-900'
            : 'bg-transparent text-neutral-900 hover:bg-neutral-100 rounded-none border border-neutral-900')
        );
      case '3d-ui':
        return (
          base +
          (primary
            ? 'bg-linear-to-b from-[#e5c99f] to-[#b88f5a] text-[#171412] rounded-xl border border-[#f5dfc0]/40 shadow-[0_4px_0_#6f5331,0_8px_16px_rgba(0,0,0,0.4)] active:translate-y-[2px] active:shadow-[0_2px_0_#6f5331]'
            : 'bg-[#2a2420] text-[#dfc399] rounded-xl border border-[#dfc399]/25 shadow-[0_3px_0_#110e0c] active:translate-y-[1px]')
        );
      case 'cyberpunk':
        return (
          base +
          (primary
            ? 'bg-black border border-[#dfc399] text-[#dfc399] hover:bg-[#dfc399]/15 rounded-none uppercase tracking-wider'
            : 'bg-[#dfc399]/10 border border-[#dfc399]/40 text-[#dfc399] rounded-none hover:bg-[#dfc399]/20')
        );
      case 'dark-mode':
        return (
          base +
          (primary
            ? 'bg-[#dfc399] text-[#14110f] rounded-xl hover:bg-[#c5a880]'
            : 'bg-[#1e1816] text-[#dfc399] rounded-xl border border-[#3e342f] hover:bg-[#2a221f]')
        );
      case 'ai-saas':
        return (
          base +
          (primary
            ? 'bg-linear-to-r from-[#dfc399] to-[#c97a53] text-[#141110] rounded-xl shadow-[0_0_18px_rgba(201,122,83,0.3)] hover:opacity-95 active:scale-95'
            : 'bg-white/8 text-[#f4eee6] rounded-xl border border-white/15 hover:bg-white/14 active:scale-95')
        );
      default:
        return base + 'bg-[#a17a4a] text-white rounded';
    }
  };

  const getInputStyle = () => {
    const isLight = theme === 'light';
    const base = 'flex-1 min-w-0 text-xs px-3 py-2 focus:outline-none ';
    switch (activeStyleId) {
      case 'flat':
        return base + 'bg-white border border-black rounded-none text-black placeholder:text-neutral-500';
      case 'skeuo':
        return base + 'bg-white border border-[#bfae9e] rounded-lg text-black shadow-inner placeholder:text-neutral-400';
      case 'neu':
        return (
          base +
          (isLight
            ? 'bg-[#ece6da] shadow-[inset_2px_2px_5px_#c9c2b4,inset_-2px_-2px_5px_#ffffff] rounded-xl text-[#3a322d] placeholder:text-[#7c7065]'
            : 'bg-[#1d1916] shadow-[inset_2px_2px_5px_#0b0908,inset_-2px_-2px_5px_#2e2823] rounded-xl text-[#e6dfd7] placeholder:text-[#8c7f73]')
        );
      case 'glass':
        return (
          base +
          (isLight
            ? 'bg-white/70 border border-black/15 rounded-xl text-[#26201c] placeholder:text-neutral-500'
            : 'bg-white/10 border border-white/15 rounded-xl text-white placeholder:text-white/45')
        );
      case 'clay':
        return (
          base +
          'bg-[#fff5f3] shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.05),inset_2px_2px_4px_rgba(150,110,60,0.12)] rounded-2xl text-[#4e3422] placeholder:text-[#8c6652]'
        );
      case 'material':
        return base + 'bg-gray-50 border-b-2 border-gray-300 focus:border-[#a17a4a] rounded-t text-gray-800';
      case 'bento':
        return base + 'bg-[#221d19] border border-white/12 rounded-xl text-white placeholder:text-neutral-400';
      case 'liq-glass':
        return (
          base +
          (isLight
            ? 'bg-white/75 border border-black/15 rounded-full text-[#26201c] placeholder:text-neutral-500'
            : 'bg-white/10 border border-white/20 rounded-full text-white placeholder:text-white/45')
        );
      case 'brutalist':
        return base + 'bg-white border-2 border-black rounded-none text-black focus:bg-[#dfc399]/15 placeholder:text-neutral-500';
      case 'minimalist':
        return base + 'bg-transparent border-b border-neutral-900 rounded-none text-neutral-900 placeholder:text-neutral-400';
      case '3d-ui':
        return base + 'bg-[#120f0d] border border-[#dfc399]/25 rounded-xl text-[#f5efe8] shadow-inner placeholder:text-[#9c9087]';
      case 'cyberpunk':
        return base + 'bg-black border border-[#dfc399]/60 focus:border-[#dfc399] rounded-none text-[#dfc399] placeholder:text-[#dfc399]/45';
      case 'dark-mode':
        return base + 'bg-[#1a1614] border border-[#2f2823] rounded-xl text-white placeholder:text-neutral-500';
      case 'ai-saas':
        return base + 'bg-white/6 border border-[#dfc399]/25 rounded-xl text-white placeholder:text-neutral-400';
      default:
        return base + 'bg-white border rounded text-black';
    }
  };

  const getSubCardStyle = () => {
    const isLight = theme === 'light';
    const base = 'flex flex-col gap-2 p-4 transition-all duration-200 ';
    switch (activeStyleId) {
      case 'flat':
        return base + 'bg-white border border-black rounded-none text-black';
      case 'skeuo':
        return base + 'bg-linear-to-b from-[#faf6f2] to-[#ebe1d5] border border-[#d2c2b0] rounded-xl shadow-xs text-[#3a322d]';
      case 'neu':
        return (
          base +
          (isLight
            ? 'bg-[#ece6da] shadow-[4px_4px_8px_#c9c2b4,-4px_-4px_8px_#ffffff] rounded-2xl text-[#3a322d]'
            : 'bg-[#1d1916] shadow-[4px_4px_8px_#0b0908,-4px_-4px_8px_#2e2823] rounded-2xl text-[#e6dfd7]')
        );
      case 'glass':
        return (
          base +
          (isLight
            ? 'bg-white/60 border border-black/10 rounded-xl backdrop-blur-xs text-[#26201c]'
            : 'bg-white/8 border border-white/12 rounded-xl backdrop-blur-xs text-white')
        );
      case 'clay':
        return (
          base +
          'bg-[#eef8f0] shadow-[inset_-3px_-3px_6px_rgba(0,0,0,0.06),inset_3px_3px_6px_#ffffff,0_4px_10px_rgba(0,0,0,0.05)] rounded-2xl text-[#1b4d22]'
        );
      case 'material':
        return base + 'bg-[#fafafa] rounded-lg shadow-xs border border-gray-200 text-gray-800';
      case 'bento':
        return base + 'bg-[#1f1b18] border border-[#322b26] rounded-2xl text-[#f3ede5]';
      case 'liq-glass':
        return (
          base +
          (isLight
            ? 'bg-white/65 border border-white/80 rounded-2xl shadow-sm text-[#26201c]'
            : 'bg-white/10 border border-white/18 rounded-2xl shadow-md text-white')
        );
      case 'brutalist':
        return base + 'bg-white border-2 border-black rounded-none text-black shadow-[3px_3px_0_#000000]';
      case 'minimalist':
        return base + 'bg-transparent border-l-2 border-neutral-300 rounded-none text-neutral-900';
      case '3d-ui':
        return base + 'bg-[#26201c] border border-[#dfc399]/20 rounded-xl text-[#f5efe8] shadow-[0_6px_0_#100d0b,0_10px_18px_rgba(0,0,0,0.3)]';
      case 'cyberpunk':
        return base + 'bg-black border border-[#dfc399]/45 text-[#dfc399] font-mono text-[11px]';
      case 'dark-mode':
        return base + 'bg-[#181513] border border-[#2a231f] rounded-xl text-[#d6cfc7]';
      case 'ai-saas':
        return base + 'bg-white/5 border border-white/12 rounded-2xl text-[#f4eee6] backdrop-blur-xs';
      default:
        return base + 'bg-white border rounded text-black';
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setNewsletterAlert(`Subscribed ${emailInput.trim()} successfully!`);
    setEmailInput('');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !rollNumber.trim()) return;
    setLoginAlert(
      `Simulated Portal Access: Welcome ${username.trim()} (${rollNumber.trim()}) — UI state verified.`
    );
  };

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const handleSelectPricing = (planName, price) => {
    setSelectedPlan({ name: planName, price });
  };

  const containerData = getContainerStyle();
  const currentStats = ANALYTICS_SERIES[timeframe];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row gap-6">
      {/* Design System Selector Sidebar */}
      <aside aria-label="Design System Selector" className="w-full lg:w-80 flex flex-col gap-4 shrink-0">
        <div className="studio-panel p-5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-bold text-sm text-(--text-primary)">
              <span className="w-7 h-7 rounded-lg bg-violet-500/12 text-violet-600 dark:text-violet-300 flex items-center justify-center">
                <Sliders className="w-4 h-4" aria-hidden="true" />
              </span>
              <span>UI Paradigm Selector</span>
            </div>
            <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
              {UI_STYLES.length} Styles
            </span>
          </div>
          <p className="text-xs leading-relaxed text-(--text-secondary)">
            Choose any of the {UI_STYLES.length} visual systems to transform layout surfaces, typography,
            buttons, inputs, and elevation in real time.
          </p>
        </div>

        {/* Style Selector List */}
        <div
          role="listbox"
          aria-label="Available UI design styles"
          className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto lg:max-h-[600px] pb-2 lg:pb-0 scrollbar-none"
        >
          {UI_STYLES.map((style) => {
            const isSelected = activeStyleId === style.id;
            return (
              <button
                key={style.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setActiveStyleId(style.id)}
                className={`flex items-start justify-between gap-3 text-left p-3 rounded-xl border transition-all min-w-[190px] lg:min-w-0 cursor-pointer ${
                  isSelected
                    ? 'btn-studio-primary'
                    : 'bg-(--surface-primary) border-(--border-color) text-(--text-primary) hover:bg-(--surface-muted) hover:border-(--border-strong)'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-xs md:text-sm truncate">{style.name}</span>
                    {style.trend && (
                      <Sparkles
                        className={`w-3 h-3 shrink-0 ${
                          isSelected ? 'text-amber-200' : 'text-fuchsia-500'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p
                    className={`text-[11px] mt-1 line-clamp-1 lg:line-clamp-2 leading-relaxed ${
                      isSelected ? 'text-indigo-100' : 'text-(--text-muted)'
                    }`}
                  >
                    {style.desc}
                  </p>
                </div>

                {style.swatch && (
                  <span
                    aria-hidden="true"
                    className="w-6 h-6 rounded-lg border shrink-0 mt-0.5 flex items-center justify-center shadow-xs"
                    style={{
                      backgroundColor: style.swatch.bg,
                      borderColor: isSelected ? 'rgba(255,255,255,0.45)' : style.swatch.border
                    }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: style.swatch.accent }}
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Main Live Preview Stage */}
      <section aria-label="Live UI Sandbox Preview" className="flex-1 min-w-0 flex flex-col gap-4">
        {/* Sandbox Toolbar: Active Style Badge + Responsive Viewport Switcher */}
        <div className="studio-panel px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-[11px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
              Active Style
            </span>
            <h1 className="text-sm md:text-base font-bold text-(--text-primary) truncate">
              {activeStyleMeta.name}
            </h1>
          </div>

          <div
            role="group"
            aria-label="Preview viewport width"
            className="flex items-center gap-1 p-1 rounded-xl border"
            style={{
              backgroundColor: 'var(--surface-primary)',
              borderColor: 'var(--border-color)'
            }}
          >
            {VIEWPORT_MODES.map((vp) => {
              const Icon = vp.icon;
              const active = viewportMode === vp.id;
              return (
                <button
                  key={vp.id}
                  type="button"
                  onClick={() => setViewportMode(vp.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                    active
                      ? 'btn-studio-primary'
                      : 'text-(--text-secondary) hover:text-(--text-primary)'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{vp.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Preview Stage Backdrop */}
        <div
          className="flex-1 flex flex-col items-center justify-center min-h-[540px] rounded-3xl border p-4 sm:p-8 relative overflow-hidden"
          style={{
            backgroundColor: 'var(--surface-muted)',
            borderColor: 'var(--border-color)'
          }}
        >
          {/* Ambient backdrop for translucent styles */}
          {(activeStyleId === 'glass' ||
            activeStyleId === 'liq-glass' ||
            activeStyleId === 'ai-saas') && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/4 left-1/4 w-60 h-60 bg-indigo-500/25 rounded-full blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1/4 right-1/4 w-60 h-60 bg-fuchsia-500/20 rounded-full blur-3xl"
              />
            </>
          )}

          {/* Responsive Mockup Container */}
          <div className={`w-full ${activeViewport.maxWidthClass} mx-auto relative z-10 transition-all duration-200`}>
            <div className={containerData.className} style={containerData.style}>
              {/* Mockup Header Nav */}
              <div
                className="flex flex-wrap items-center justify-between pb-4 border-b gap-3 mb-5"
                style={{
                  borderColor:
                    activeStyleId === 'brutalist' ? '#000000' : 'rgba(161,122,74,0.2)'
                }}
              >
                <div className="flex items-center gap-1.5 font-extrabold text-sm tracking-wider uppercase">
                  <Cpu className="w-4 h-4 text-[#a17a4a] dark:text-[#dfc399]" aria-hidden="true" />
                  <span>VIT.Studio</span>
                </div>

                <div className="flex flex-wrap gap-3 text-[11px] uppercase font-bold tracking-wider">
                  {[
                    { id: 'home', label: 'Home' },
                    { id: 'analytics', label: 'Analytics' },
                    { id: 'pricing', label: 'Pricing' },
                    { id: 'contact', label: 'Login' }
                  ].map((page) => (
                    <button
                      key={page.id}
                      type="button"
                      onClick={() => setDummyPage(page.id)}
                      className={`cursor-pointer transition-opacity ${
                        dummyPage === page.id
                          ? 'text-[#a17a4a] dark:text-[#dfc399] underline decoration-2 underline-offset-4 opacity-100'
                          : 'opacity-65 hover:opacity-100'
                      }`}
                    >
                      {page.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setDummyPage('contact')}
                  className={getButtonStyle(true) + ' !py-1 !px-2.5'}
                >
                  Sign In
                </button>
              </div>

              {/* MOCKUP PAGE 1: HOME */}
              {dummyPage === 'home' && (
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#c97a53]">
                      Live Website Landing Canvas
                    </span>
                    <h2 className="text-xl md:text-2xl font-bold leading-tight tracking-tight">
                      Deploy Intelligent SaaS Interfaces
                    </h2>
                    <p className="text-xs leading-relaxed opacity-80">
                      Previewing <strong>{activeStyleMeta.name}</strong> across buttons, inputs,
                      cards, and navigation. Switch pages above or change viewport width to inspect
                      layout behavior.
                    </p>
                  </div>

                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      aria-label="Newsletter email address"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="abhijay@vitbhopal.ac.in"
                      required
                      className={getInputStyle()}
                    />
                    <button type="submit" className={getButtonStyle(true)}>
                      Subscribe
                    </button>
                  </form>

                  {newsletterAlert && (
                    <div
                      role="status"
                      className="p-3 rounded-xl border text-xs font-medium flex items-center justify-between gap-2"
                      style={{
                        backgroundColor:
                          activeStyleId === 'clay' ? '#e8f5e9' : 'rgba(16, 185, 129, 0.12)',
                        borderColor:
                          activeStyleId === 'brutalist' ? '#000' : 'rgba(16, 185, 129, 0.3)',
                        color: activeStyleId === 'clay' ? '#1b5e20' : '#059669'
                      }}
                    >
                      <span className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{newsletterAlert}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setNewsletterAlert('')}
                        className="text-[11px] underline cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className={getSubCardStyle()}>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold uppercase tracking-wider opacity-65">
                          Surface Depth
                        </span>
                        <button
                          type="button"
                          aria-label="Favorite surface depth card"
                          aria-pressed={likedCards.card1}
                          onClick={() => setLikedCards((p) => ({ ...p, card1: !p.card1 }))}
                          className="cursor-pointer p-1 rounded"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${
                              likedCards.card1 ? 'fill-red-500 text-red-500' : 'opacity-45'
                            }`}
                          />
                        </button>
                      </div>
                      <h3 className="font-bold text-xs">Tactile Component Layer</h3>
                      <p className="text-[11px] leading-relaxed opacity-80">
                        Shadows, borders, and corner radii update immediately per active design
                        system.
                      </p>
                    </div>

                    <div className={getSubCardStyle()}>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold uppercase tracking-wider opacity-65">
                          Student Profile
                        </span>
                        <button
                          type="button"
                          aria-label="Favorite student profile card"
                          aria-pressed={likedCards.card2}
                          onClick={() => setLikedCards((p) => ({ ...p, card2: !p.card2 }))}
                          className="cursor-pointer p-1 rounded"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${
                              likedCards.card2 ? 'fill-red-500 text-red-500' : 'opacity-45'
                            }`}
                          />
                        </button>
                      </div>
                      <h3 className="font-bold text-xs">Developer Identity</h3>
                      <p className="text-[11px] leading-relaxed opacity-80">
                        Design system sandbox built by AbhijayShah (VIT Bhopal University).
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* MOCKUP PAGE 2: ANALYTICS */}
              {dummyPage === 'analytics' && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-bold">Metrics Dashboard Analytics</h2>
                      <p className="text-[11px] opacity-75">
                        AbhijayShah (VIT Bhopal University) &mdash; Interactive Monitor
                      </p>
                    </div>
                    <div className="flex gap-1">
                      {Object.keys(ANALYTICS_SERIES).map((range) => (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setTimeframe(range)}
                          className={
                            getButtonStyle(timeframe === range) + ' !px-2 !py-1 !text-[10px]'
                          }
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className={getSubCardStyle() + ' text-center !py-3'}>
                      <span className="text-[10px] uppercase tracking-wider opacity-65">
                        Latency
                      </span>
                      <span className="text-sm font-bold block mt-0.5">{currentStats.latency}</span>
                    </div>
                    <div className={getSubCardStyle() + ' text-center !py-3'}>
                      <span className="text-[10px] uppercase tracking-wider opacity-65">
                        Active Sessions
                      </span>
                      <span className="text-sm font-bold block mt-0.5">{currentStats.sessions}</span>
                    </div>
                    <div className={getSubCardStyle() + ' text-center !py-3'}>
                      <span className="text-[10px] uppercase tracking-wider opacity-65">
                        Build Check
                      </span>
                      <span className="text-sm font-semibold text-emerald-500 block mt-0.5">
                        {currentStats.build}
                      </span>
                    </div>
                  </div>

                  <div className={getSubCardStyle()}>
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-xs font-bold flex items-center gap-1.5">
                        <BarChart2 className="w-3.5 h-3.5 text-[#a17a4a]" aria-hidden="true" />
                        Development Checklist ({completedTasksCount}/{tasks.length})
                      </h3>
                      <span className="text-[10px] font-mono opacity-70">
                        {Math.round((completedTasksCount / tasks.length) * 100)}%
                      </span>
                    </div>

                    <div className="flex flex-col gap-2">
                      {tasks.map((t) => (
                        <label
                          key={t.id}
                          className="flex items-center gap-2 text-xs cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={t.completed}
                            onChange={() => toggleTask(t.id)}
                            className="rounded border-gray-400 accent-[#c5a880]"
                          />
                          <span className={t.completed ? 'line-through opacity-55' : ''}>
                            {t.text}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* MOCKUP PAGE 3: PRICING */}
              {dummyPage === 'pricing' && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1 text-center">
                    <h2 className="text-lg font-bold">Simple Licensing &amp; Pricing</h2>
                    <p className="text-[11px] opacity-75">
                      Interactive tier comparison rendered in {activeStyleMeta.name}
                    </p>
                  </div>

                  {selectedPlan && (
                    <div
                      role="status"
                      className="p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2"
                      style={{
                        backgroundColor: 'rgba(161, 122, 74, 0.12)',
                        borderColor: 'rgba(161, 122, 74, 0.3)'
                      }}
                    >
                      <span>
                        Selected <strong>{selectedPlan.name}</strong> ({selectedPlan.price}/month)
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedPlan(null)}
                        className="text-[11px] underline cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className={getSubCardStyle() + ' relative'}>
                      <span className="text-[9px] bg-gray-500/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider max-w-max">
                        Basic
                      </span>
                      <div className="my-1.5">
                        <span className="text-base font-extrabold">$0</span>
                        <span className="text-[10px] opacity-65">/month</span>
                      </div>
                      <div className="text-[10px] flex flex-col gap-1 opacity-85 my-1">
                        <div>&bull; 1 Active Workspace</div>
                        <div>&bull; Standard Typography</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectPricing('Basic', '$0')}
                        className={getButtonStyle(selectedPlan?.name === 'Basic') + ' !py-1 w-full mt-auto'}
                      >
                        {selectedPlan?.name === 'Basic' ? 'Selected' : 'Select'}
                      </button>
                    </div>

                    <div className={getSubCardStyle() + ' relative border-[#c5a880]/40 border-2'}>
                      <span className="text-[9px] bg-[#a17a4a]/15 text-[#a17a4a] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider max-w-max">
                        Pro Studio
                      </span>
                      <div className="my-1.5">
                        <span className="text-base font-extrabold">$29</span>
                        <span className="text-[10px] opacity-65">/month</span>
                      </div>
                      <div className="text-[10px] flex flex-col gap-1 opacity-85 my-1">
                        <div>&bull; {UI_STYLES.length} UI Design Styles</div>
                        <div>&bull; Access Code Builder</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectPricing('Pro Studio', '$29')}
                        className={getButtonStyle(true) + ' !py-1 w-full mt-auto'}
                      >
                        {selectedPlan?.name === 'Pro Studio' ? 'Selected' : 'Checkout'}
                      </button>
                    </div>

                    <div className={getSubCardStyle()}>
                      <span className="text-[9px] bg-gray-500/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider max-w-max">
                        Custom
                      </span>
                      <div className="my-1.5">
                        <span className="text-base font-extrabold">$199</span>
                        <span className="text-[10px] opacity-65">/month</span>
                      </div>
                      <div className="text-[10px] flex flex-col gap-1 opacity-85 my-1">
                        <div>&bull; Custom 3D Tokens</div>
                        <div>&bull; Priority Support</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectPricing('Custom', '$199')}
                        className={getButtonStyle(selectedPlan?.name === 'Custom') + ' !py-1 w-full mt-auto'}
                      >
                        {selectedPlan?.name === 'Custom' ? 'Selected' : 'Contact'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* MOCKUP PAGE 4: LOGIN / CONTACT */}
              {dummyPage === 'contact' && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-bold">Developer Authentication</h2>
                    <p className="text-[11px] opacity-75">
                      Simulated login form to preview input and validation states
                    </p>
                  </div>

                  <form onSubmit={handleLoginSubmit} className="flex flex-col gap-3">
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="playground-username"
                        className="text-[10px] uppercase font-bold tracking-wider opacity-70 flex items-center gap-1"
                      >
                        <User className="w-3 h-3" aria-hidden="true" /> Student Name
                      </label>
                      <input
                        id="playground-username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        className={getInputStyle() + ' !w-full'}
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="playground-uid"
                        className="text-[10px] uppercase font-bold tracking-wider opacity-70 flex items-center gap-1"
                      >
                        <Lock className="w-3 h-3" aria-hidden="true" /> University
                      </label>
                      <input
                        id="playground-uid"
                        type="text"
                        value={rollNumber}
                        onChange={(e) => setRollNumber(e.target.value)}
                        required
                        className={getInputStyle() + ' !w-full'}
                      />
                    </div>

                    <button type="submit" className={getButtonStyle(true) + ' w-full mt-1'}>
                      Authenticate Portal (Simulated)
                    </button>
                  </form>

                  {loginAlert && (
                    <div
                      role="status"
                      className="p-3 rounded-xl border text-xs leading-relaxed flex items-start justify-between gap-2"
                      style={{
                        backgroundColor:
                          activeStyleId === 'clay' ? '#e8f5e9' : 'rgba(16, 185, 129, 0.1)',
                        borderColor:
                          activeStyleId === 'brutalist' ? '#000' : 'rgba(16, 185, 129, 0.25)',
                        color: activeStyleId === 'clay' ? '#1b5e20' : '#059669'
                      }}
                    >
                      <span className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{loginAlert}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setLoginAlert('')}
                        className="text-[11px] underline shrink-0 cursor-pointer"
                      >
                        Close
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Mockup Footer */}
              <div
                className="border-t pt-3 flex justify-between items-center text-[10px] opacity-65 mt-5"
                style={{
                  borderColor:
                    activeStyleId === 'brutalist' ? '#000000' : 'rgba(161, 122, 74, 0.18)'
                }}
              >
                <span>&copy; 2026 VIT.Studio</span>
                <span className="font-mono">AbhijayShah · VIT Bhopal University</span>
              </div>
            </div>
          </div>
        </div>

        {/* Active Design System Metadata Card */}
        <div className="studio-panel p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-xl bg-indigo-500/12 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0">
              <Info className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <div className="font-bold text-(--text-primary)">
                {activeStyleMeta.name} &mdash; System Breakdown
              </div>
              <p className="text-(--text-secondary)">
                {activeStyleMeta.desc} Common examples: {activeStyleMeta.examples}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 shrink-0">
            {activeStyleMeta.features.map((feat) => (
              <span
                key={feat}
                className="text-[10px] px-2.5 py-1 rounded-lg border text-(--text-secondary)"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-color)'
                }}
              >
                {feat}
              </span>
            ))}
          </div>
        </div>
      </section>
      </div>

      {/* Tool Page Display Ad Placement (Below Interactive Sandbox) */}
      <DisplayAd slotKey="tools" />
    </div>
  );
}
