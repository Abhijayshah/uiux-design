import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Network,
  Eye,
  MessageSquare,
  Plus,
  Minus,
  CheckCircle,
  AlertCircle,
  Volume2,
  Sparkles,
  Send,
  ArrowLeftRight,
  RotateCcw,
  Trash2,
  FolderOpen,
  FileText,
  X
} from 'lucide-react';
import {
  calculateContrastRatio,
  getWcagCompliance,
  isValidHex,
  normalizeHex
} from '../utils/contrast';
import DisplayAd from './ads/DisplayAd';

const IA_TREE = {
  id: 'root',
  label: '/ root',
  subtitle: 'Homepage Index',
  kind: 'folder',
  purpose: 'Primary landing entry point linking core product workflows and documentation.',
  children: [
    {
      id: 'dashboard',
      label: '/dashboard',
      subtitle: 'User Portal Panel',
      kind: 'folder',
      purpose: 'Authenticated workspace housing live telemetry and design sandboxes.',
      children: [
        {
          id: 'analytics-page',
          label: 'analytics_overview.html',
          subtitle: 'SaaS Chart Stats',
          kind: 'leaf',
          purpose: 'Displays product KPIs, latency trends, and funnel conversion metrics.'
        },
        {
          id: 'analytics',
          label: '/charts',
          subtitle: 'Data Visualization Nodes',
          kind: 'folder',
          purpose: 'Sub-directory for raw chart datasets and downloadable reports.',
          children: [
            {
              id: 'latency-json',
              label: 'live_database_latency.json',
              subtitle: 'Telemetry feed',
              kind: 'leaf',
              purpose: 'Structured JSON payload powering real-time latency widgets.'
            },
            {
              id: 'cohort-csv',
              label: 'cohort_retention_table.csv',
              subtitle: 'Exportable metrics',
              kind: 'leaf',
              purpose: 'Weekly retention breakdown for product UX analysis.'
            }
          ]
        },
        {
          id: 'sandbox-page',
          label: 'component_sandbox.html',
          subtitle: 'Style Sandbox UI',
          kind: 'leaf',
          purpose: 'Interactive design system switcher testing components across styles.'
        }
      ]
    },
    {
      id: 'settings',
      label: '/settings',
      subtitle: 'Account Preferences',
      kind: 'folder',
      purpose: 'User profile, workspace theme, and security configuration.',
      children: [
        {
          id: 'avatar-route',
          label: 'profile_settings.html',
          subtitle: 'Profile & avatar',
          kind: 'leaf',
          purpose: 'Manage display name, student UID, and notification defaults.'
        },
        {
          id: 'security-route',
          label: 'security_preferences.html',
          subtitle: 'Access & sessions',
          kind: 'leaf',
          purpose: 'Configure active browser sessions and token preferences.'
        }
      ]
    },
    {
      id: 'credits-page',
      label: 'about_credits.html',
      subtitle: 'VIT Bhopal University details',
      kind: 'leaf',
      purpose: 'Project attribution, academic metadata, and changelog notes.'
    }
  ]
};

const FOLDER_IDS = ['root', 'dashboard', 'analytics', 'settings'];

const CONTRAST_PRESETS = [
  { label: 'WCAG AAA Indigo', bg: '#ffffff', fg: '#312e81' },
  { label: 'WCAG AAA Midnight', bg: '#0f172a', fg: '#a5b4fc' },
  { label: 'Low Contrast (Fail)', bg: '#eef2ff', fg: '#a5b4fc' }
];

const QUICK_PROMPTS = [
  'What is WCAG accessibility?',
  'How to organize Figma layers?',
  'UX designs suggestions'
];

function findNodePath(node, targetId, trail = []) {
  const nextTrail = [...trail, node.label];
  if (node.id === targetId) return { node, path: nextTrail };
  if (!node.children) return null;
  for (const child of node.children) {
    const found = findNodePath(child, targetId, nextTrail);
    if (found) return found;
  }
  return null;
}

function getMockAssistantReply(prompt) {
  const normalized = prompt.toLowerCase();
  if (normalized.includes('accessibility') || normalized.includes('wcag')) {
    return 'Simulated UX Tip: Aim for at least 4.5:1 contrast for normal body text (WCAG AA) and 7:1 for enhanced readability (WCAG AAA), paired with semantic headings and visible focus rings.';
  }
  if (normalized.includes('figma') || normalized.includes('layer')) {
    return 'Simulated UX Tip: Separate Figma files into Foundations (tokens), Components (variants), and Flows (prototypes), and use consistent auto-layout naming to avoid handoff ambiguity.';
  }
  if (normalized.includes('bento') || normalized.includes('layout') || normalized.includes('design')) {
    return 'Simulated UX Tip: Group related metrics into predictable Bento grid modules, limit primary calls to action per viewport, and verify readability across 375px mobile and 1440px desktop screens.';
  }
  return 'Simulated UX Tip: Pair clear visual hierarchy with immediate interactive feedback (loading, empty, and confirmation states) so users always understand system status.';
}

export default function UXSimulators({
  initialSimulator = 'ia',
  selectedUXContext = null,
  onClearContext,
  theme
}) {
  const [activeSimulator, setActiveSimulator] = useState(initialSimulator);

  // 1. INFORMATION ARCHITECTURE STATE
  const [expandedNodes, setExpandedNodes] = useState({
    root: true,
    dashboard: true,
    settings: false,
    analytics: false
  });
  const [selectedNodeId, setSelectedNodeId] = useState('dashboard');

  const toggleNode = (nodeId) => {
    setExpandedNodes((prev) => ({ ...prev, [nodeId]: !prev[nodeId] }));
  };

  const setAllNodes = (expanded) => {
    setExpandedNodes(
      FOLDER_IDS.reduce((acc, id) => {
        acc[id] = expanded;
        return acc;
      }, {})
    );
  };

  const selectedNodeInfo = useMemo(
    () => findNodePath(IA_TREE, selectedNodeId) || { node: IA_TREE, path: [IA_TREE.label] },
    [selectedNodeId]
  );
  const selectedNode = selectedNodeInfo.node;

  // 2. ACCESSIBILITY INSPECTOR STATE (derived defaults without setState in useEffect)
  const themeDefaultColors = useMemo(
    () =>
      theme === 'light'
        ? { bg: '#ffffff', fg: '#312e81' }
        : { bg: '#0f172a', fg: '#c7d2fe' },
    [theme]
  );

  const [customColors, setCustomColors] = useState(null);
  const [speakOutput, setSpeakOutput] = useState('');

  const bgColor = customColors ? customColors.bg : themeDefaultColors.bg;
  const textColor = customColors ? customColors.fg : themeDefaultColors.fg;

  const updateBgColor = (value) => {
    setCustomColors({ bg: value, fg: textColor });
  };

  const updateTextColor = (value) => {
    setCustomColors({ bg: bgColor, fg: value });
  };

  const bgValid = isValidHex(bgColor);
  const fgValid = isValidHex(textColor);
  const contrastRatio = useMemo(
    () => calculateContrastRatio(bgColor, textColor),
    [bgColor, textColor]
  );
  const compliance = useMemo(() => getWcagCompliance(contrastRatio), [contrastRatio]);

  const normalizedBgPicker = normalizeHex(bgColor) || '#ffffff';
  const normalizedFgPicker = normalizeHex(textColor) || '#000000';

  const swapColors = () => {
    setCustomColors({ bg: textColor, fg: bgColor });
  };

  const triggerScreenReader = () => {
    if (contrastRatio === null) {
      setSpeakOutput(
        'Simulated Screen Reader: Unable to evaluate contrast until both background and foreground hex colors are valid.'
      );
      return;
    }
    const levelLabel = compliance.aaaNormal
      ? 'WCAG AA and AAA passed.'
      : compliance.aaNormal
        ? 'WCAG AA passed; AAA requires 7 to 1.'
        : 'Contrast check failed for standard body text.';
    setSpeakOutput(
      `Simulated Screen Reader Announcement: "Sample card heading. Background ${normalizedBgPicker}, foreground ${normalizedFgPicker}. Contrast ratio ${contrastRatio} to 1. ${levelLabel}"`
    );
  };

  // 3. CONVERSATIONAL UX SIMULATOR STATE
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      time: 'Ready',
      text: 'Hello! I am a simulated UX assistant using local mock responses. Pick a quick prompt below or enter a topic like accessibility or Figma layers.'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const nextMsgIdRef = useRef(2);
  const replyTimerRef = useRef(null);
  const chatScrollRef = useRef(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const sendMessageText = (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
    }

    const userMsg = {
      id: nextMsgIdRef.current++,
      sender: 'user',
      time: 'Just now',
      text: trimmed
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    replyTimerRef.current = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: nextMsgIdRef.current++,
          sender: 'ai',
          time: 'Simulated',
          text: getMockAssistantReply(trimmed)
        }
      ]);
      setIsTyping(false);
    }, 550);
  };

  const handleClearChat = () => {
    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
    }
    setIsTyping(false);
    setMessages([]);
  };

  const renderTreeNode = (node, depth = 0) => {
    const hasChildren = Array.isArray(node.children) && node.children.length > 0;
    const isExpanded = Boolean(expandedNodes[node.id]);
    const isSelected = selectedNodeId === node.id;

    return (
      <div key={node.id} className="flex flex-col">
        <div
          className={`flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 transition-colors ${
            isSelected
              ? 'bg-indigo-500/15 text-(--text-primary)'
              : 'hover:bg-(--surface-muted) text-(--text-secondary)'
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            {hasChildren ? (
              <button
                type="button"
                onClick={() => toggleNode(node.id)}
                aria-expanded={isExpanded}
                aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${node.label}`}
                className="p-1 rounded border cursor-pointer shrink-0"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-color)'
                }}
              >
                {isExpanded ? (
                  <Minus className="w-3 h-3 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                ) : (
                  <Plus className="w-3 h-3 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                )}
              </button>
            ) : (
              <span className="w-5 flex justify-center shrink-0">
                <FileText className="w-3.5 h-3.5 text-(--text-muted)" aria-hidden="true" />
              </span>
            )}

            <button
              type="button"
              onClick={() => setSelectedNodeId(node.id)}
              className="flex items-center gap-2 text-left min-w-0 cursor-pointer"
            >
              {hasChildren && (
                <FolderOpen
                  className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span className="font-mono text-xs font-semibold truncate">{node.label}</span>
              <span className="text-[11px] text-(--text-muted) hidden sm:inline truncate">
                ({node.subtitle})
              </span>
            </button>
          </div>

          {hasChildren && (
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-(--surface-primary) text-(--text-muted) shrink-0">
              {node.children.length}
            </span>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div
            className="ml-4 pl-3 border-l flex flex-col gap-1 mt-1"
            style={{ borderColor: 'var(--border-color)' }}
          >
            {node.children.map((child) => renderTreeNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6 py-6 max-w-7xl mx-auto px-4 md:px-8">
      {/* Selected UX Paradigm Context Banner (when launched from Dashboard) */}
      {selectedUXContext && (
        <div className="studio-panel px-4 py-3 flex items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-teal-600/10 text-teal-700 dark:text-teal-300 border border-teal-600/20">
              Selected Paradigm
            </span>
            <strong className="text-(--text-primary)">{selectedUXContext.name}</strong>
            <span className="text-(--text-secondary)">&mdash; {selectedUXContext.goal}</span>
          </div>
          {onClearContext && (
            <button
              type="button"
              onClick={onClearContext}
              aria-label="Dismiss paradigm banner"
              className="p-1 rounded-lg text-(--text-muted) hover:text-(--text-primary) cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* Header & Simulator Switcher */}
      <div
        className="flex flex-col md:flex-row gap-4 md:items-center justify-between border-b pb-5"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <div>
          <h1 className="text-2xl font-bold text-(--text-primary)">UX Paradigm Simulators</h1>
          <p className="text-xs md:text-sm mt-1 text-(--text-secondary)">
            Hands-on labs for information architecture, WCAG color contrast, and conversational UX flows.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="UX Simulators"
          className="flex p-1.5 rounded-2xl border overflow-x-auto scrollbar-none shadow-xs"
          style={{
            backgroundColor: 'var(--surface-primary)',
            borderColor: 'var(--border-color)'
          }}
        >
          {[
            { id: 'ia', label: 'Information Architecture', icon: Network, tint: 'text-cyan-600 dark:text-cyan-400' },
            { id: 'accessibility', label: 'Accessibility Inspector', icon: Eye, tint: 'text-emerald-600 dark:text-emerald-400' },
            { id: 'chat', label: 'Conversational UX', icon: MessageSquare, tint: 'text-violet-600 dark:text-violet-400' }
          ].map((item) => {
            const Icon = item.icon;
            const active = activeSimulator === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSimulator(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs md:text-sm font-semibold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'btn-studio-primary'
                    : 'text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted)'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : item.tint}`} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Simulator Panel */}
      <div className="studio-panel p-5 md:p-8 min-h-[460px]">
        {/* SIMULATOR 1: INFORMATION ARCHITECTURE */}
        {activeSimulator === 'ia' && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold flex items-center gap-2.5 text-(--text-primary)">
                  <span className="w-8 h-8 rounded-xl bg-cyan-500/12 text-cyan-600 dark:text-cyan-300 flex items-center justify-center shrink-0">
                    <Network className="w-4 h-4" aria-hidden="true" />
                  </span>
                  Web Taxonomy Navigation Tree
                </h2>
                <p className="text-xs leading-relaxed text-(--text-secondary) mt-1 max-w-2xl">
                  Expand or collapse hierarchy nodes and click any route to inspect its role and parent-child structure.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setAllNodes(true)}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer text-(--text-primary) hover:bg-(--surface-muted)"
                  style={{
                    backgroundColor: 'var(--surface-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  Expand All
                </button>
                <button
                  type="button"
                  onClick={() => setAllNodes(false)}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer text-(--text-primary) hover:bg-(--surface-muted)"
                  style={{
                    backgroundColor: 'var(--surface-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  Collapse All
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
              <div
                className="lg:col-span-2 p-4 rounded-2xl border"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-color)'
                }}
              >
                {renderTreeNode(IA_TREE)}
              </div>

              <aside
                aria-label="Selected Route Details"
                className="p-4 rounded-2xl border flex flex-col gap-3"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-color)'
                }}
              >
                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-600 dark:text-indigo-400">
                  Node Inspector
                </span>
                <div className="text-[11px] font-mono text-(--text-muted) break-words">
                  {selectedNodeInfo.path.join(' > ')}
                </div>
                <div>
                  <div className="font-mono text-sm font-bold text-(--text-primary)">
                    {selectedNode.label}
                  </div>
                  <div className="text-xs text-(--text-muted)">{selectedNode.subtitle}</div>
                </div>
                <p className="text-xs leading-relaxed text-(--text-secondary)">
                  {selectedNode.purpose}
                </p>
                <div
                  className="pt-3 border-t flex items-center justify-between text-xs"
                  style={{ borderColor: 'var(--border-color)' }}
                >
                  <span className="text-(--text-muted)">Node Type</span>
                  <span className="font-mono font-semibold text-(--text-primary)">
                    {selectedNode.kind === 'folder' ? 'Directory Branch' : 'Leaf Endpoint'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-(--text-muted)">Direct Children</span>
                  <span className="font-mono font-semibold text-(--text-primary)">
                    {selectedNode.children ? selectedNode.children.length : 0}
                  </span>
                </div>
              </aside>
            </div>
          </div>
        )}

        {/* SIMULATOR 2: ACCESSIBILITY INSPECTOR */}
        {activeSimulator === 'accessibility' && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold flex items-center gap-2.5 text-(--text-primary)">
                  <span className="w-8 h-8 rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0">
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  </span>
                  WCAG Color Contrast &amp; Screen Reader Inspector
                </h2>
                <p className="text-xs leading-relaxed text-(--text-secondary) mt-1 max-w-2xl">
                  Test foreground and background color combinations against WCAG 2.1 thresholds (AA 4.5:1 normal, AA 3.0:1 large, AAA 7.0:1 normal).
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {CONTRAST_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setCustomColors({ bg: preset.bg, fg: preset.fg })}
                    className="px-2.5 py-1 text-[11px] font-medium rounded-lg border cursor-pointer text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted)"
                    style={{
                      backgroundColor: 'var(--surface-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              {/* Preview Column */}
              <div className="flex flex-col gap-3">
                <div
                  className="min-h-[180px] rounded-2xl flex flex-col items-center justify-center gap-2 p-6 border transition-colors"
                  style={{
                    backgroundColor: bgValid ? normalizedBgPicker : 'var(--surface-muted)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  <span
                    className="text-lg font-bold text-center"
                    style={{ color: fgValid ? normalizedFgPicker : 'var(--text-primary)' }}
                  >
                    Large Bold Heading Sample (18px+)
                  </span>
                  <span
                    className="text-sm text-center max-w-sm"
                    style={{ color: fgValid ? normalizedFgPicker : 'var(--text-primary)' }}
                  >
                    Standard body copy readability check for UI/UX Studio Labs (AbhijayShah).
                  </span>
                </div>

                {/* Compliance Breakdown Badges */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { label: 'AA Normal', req: '4.5:1', pass: compliance.aaNormal },
                    { label: 'AA Large', req: '3.0:1', pass: compliance.aaLarge },
                    { label: 'AAA Normal', req: '7.0:1', pass: compliance.aaaNormal },
                    { label: 'AAA Large', req: '4.5:1', pass: compliance.aaaLarge }
                  ].map((rule) => (
                    <div
                      key={rule.label}
                      className="p-2.5 rounded-xl border flex flex-col gap-1"
                      style={{
                        backgroundColor: 'var(--surface-primary)',
                        borderColor: 'var(--border-color)'
                      }}
                    >
                      <span className="text-[10px] font-semibold text-(--text-muted)">
                        {rule.label} ({rule.req})
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-bold ${
                          rule.pass
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {rule.pass ? (
                          <CheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        {rule.pass ? 'PASS' : 'FAIL'}
                      </span>
                    </div>
                  ))}
                </div>

                {speakOutput && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="p-3 border rounded-xl text-xs font-mono leading-relaxed flex items-start gap-2"
                    style={{
                      backgroundColor: 'var(--surface-primary)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)'
                    }}
                  >
                    <Volume2 className="w-4 h-4 shrink-0 mt-0.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                    <span>{speakOutput}</span>
                  </div>
                )}

                <p className="text-[11px] text-(--text-muted)">
                  Note: Educational contrast and speech preview only &mdash; always verify production apps with real screen readers, keyboard navigation, and full WCAG audit tools.
                </p>
              </div>

              {/* Controls Column */}
              <div
                className="flex flex-col gap-4 p-5 rounded-2xl border"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-color)'
                }}
              >
                <div
                  className="flex items-center justify-between border-b pb-3"
                  style={{ borderColor: 'var(--border-color)' }}
                >
                  <span className="text-xs font-semibold text-(--text-secondary)">
                    Calculated Contrast Ratio
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold font-mono text-(--text-primary)">
                      {contrastRatio !== null ? `${contrastRatio} : 1` : 'Invalid Hex'}
                    </span>
                    {contrastRatio !== null && (
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                          compliance.aaNormal
                            ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30 dark:text-emerald-300'
                            : 'bg-red-500/10 text-red-700 border-red-500/30 dark:text-red-300'
                        }`}
                      >
                        {compliance.aaNormal ? 'AA Pass' : 'Below AA'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Background Picker */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="a11y-bg-hex"
                    className="text-[11px] uppercase font-bold tracking-wider text-(--text-muted)"
                  >
                    Background Color (Hex)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      aria-label="Background color picker"
                      value={normalizedBgPicker}
                      onChange={(e) => updateBgColor(e.target.value)}
                      className="w-11 h-9 rounded-lg border cursor-pointer bg-transparent"
                      style={{ borderColor: 'var(--border-color)' }}
                    />
                    <input
                      id="a11y-bg-hex"
                      type="text"
                      value={bgColor}
                      onChange={(e) => updateBgColor(e.target.value)}
                      placeholder="#ffffff"
                      aria-invalid={!bgValid}
                      className="flex-1 text-xs font-mono px-3 h-9 border rounded-lg text-(--text-primary)"
                      style={{
                        backgroundColor: 'var(--surface-elevated)',
                        borderColor: bgValid ? 'var(--border-color)' : '#ef4444'
                      }}
                    />
                  </div>
                  {!bgValid && (
                    <span className="text-[11px] text-red-500">
                      Enter a valid 3-digit or 6-digit hex color (e.g. #ffffff).
                    </span>
                  )}
                </div>

                {/* Foreground Picker */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="a11y-fg-hex"
                    className="text-[11px] uppercase font-bold tracking-wider text-(--text-muted)"
                  >
                    Foreground Text Color (Hex)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      aria-label="Text color picker"
                      value={normalizedFgPicker}
                      onChange={(e) => updateTextColor(e.target.value)}
                      className="w-11 h-9 rounded-lg border cursor-pointer bg-transparent"
                      style={{ borderColor: 'var(--border-color)' }}
                    />
                    <input
                      id="a11y-fg-hex"
                      type="text"
                      value={textColor}
                      onChange={(e) => updateTextColor(e.target.value)}
                      placeholder="#312e81"
                      aria-invalid={!fgValid}
                      className="flex-1 text-xs font-mono px-3 h-9 border rounded-lg text-(--text-primary)"
                      style={{
                        backgroundColor: 'var(--surface-elevated)',
                        borderColor: fgValid ? 'var(--border-color)' : '#ef4444'
                      }}
                    />
                  </div>
                  {!fgValid && (
                    <span className="text-[11px] text-red-500">
                      Enter a valid 3-digit or 6-digit hex color (e.g. #312e81).
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={swapColors}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border cursor-pointer text-(--text-primary) hover:bg-(--surface-muted)"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      borderColor: 'var(--border-color)'
                    }}
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                    Swap Colors
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCustomColors(null);
                      setSpeakOutput('');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border cursor-pointer text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted)"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      borderColor: 'var(--border-color)'
                    }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reset Defaults
                  </button>
                </div>

                <button
                  type="button"
                  onClick={triggerScreenReader}
                  className="btn-studio-primary w-full py-2.5 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  Simulate Screen Reader Announcement
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SIMULATOR 3: CONVERSATIONAL UX */}
        {activeSimulator === 'chat' && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold flex items-center gap-2.5 text-(--text-primary)">
                  <span className="w-8 h-8 rounded-xl bg-violet-500/12 text-violet-600 dark:text-violet-300 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  </span>
                  Conversational UX Pattern Simulator
                </h2>
                <p className="text-xs leading-relaxed text-(--text-secondary) mt-1 max-w-2xl">
                  Explore conversational turn-taking, prompt chips, typing indicators, and empty-state recovery.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full border bg-amber-500/10 text-amber-700 border-amber-500/25 dark:text-amber-300">
                  Simulated Local Responses (No Live LLM)
                </span>
                <button
                  type="button"
                  onClick={handleClearChat}
                  disabled={messages.length === 0 && !isTyping}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed text-(--text-secondary) hover:text-(--text-primary)"
                  style={{
                    backgroundColor: 'var(--surface-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear
                </button>
              </div>
            </div>

            <div
              className="rounded-2xl overflow-hidden flex flex-col h-[360px] border"
              style={{
                backgroundColor: 'var(--surface-primary)',
                borderColor: 'var(--border-color)'
              }}
            >
              {/* Message Feed */}
              <div
                ref={chatScrollRef}
                aria-live="polite"
                className="flex-1 p-4 overflow-y-auto flex flex-col gap-3"
              >
                {messages.length === 0 && !isTyping ? (
                  <div className="m-auto text-center max-w-sm flex flex-col items-center gap-3 py-6">
                    <MessageSquare className="w-8 h-8 text-(--text-muted)" aria-hidden="true" />
                    <div className="text-sm font-semibold text-(--text-primary)">
                      Conversation cleared
                    </div>
                    <p className="text-xs text-(--text-muted)">
                      Start a simulated UX dialogue using a quick prompt below or type your own question.
                    </p>
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {QUICK_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => sendMessageText(prompt)}
                          className="text-[11px] px-3 py-1 rounded-full border cursor-pointer text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted)"
                          style={{
                            backgroundColor: 'var(--surface-elevated)',
                            borderColor: 'var(--border-color)'
                          }}
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isAi = msg.sender === 'ai';
                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                        className={`flex flex-col max-w-[85%] sm:max-w-[75%] p-3.5 rounded-2xl text-xs leading-relaxed border ${
                          isAi ? 'self-start' : 'self-end'
                        }`}
                        style={{
                          background: isAi
                            ? 'var(--surface-elevated)'
                            : 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                          color: isAi ? 'var(--text-primary)' : '#ffffff',
                          borderColor: isAi ? 'var(--border-color)' : 'rgba(255,255,255,0.2)'
                        }}
                      >
                        <div className="flex items-center justify-between gap-4 mb-1">
                          <span
                            className="font-bold text-[10px] uppercase tracking-wider"
                            style={{
                              color: isAi ? 'var(--text-muted)' : 'rgba(255,255,255,0.82)'
                            }}
                          >
                            {isAi ? 'Simulated Assistant' : 'AbhijayShah (User)'}
                          </span>
                          <span
                            className="text-[10px]"
                            style={{ color: isAi ? 'var(--text-muted)' : 'rgba(255,255,255,0.75)' }}
                          >
                            {msg.time}
                          </span>
                        </div>
                        <span>{msg.text}</span>
                      </motion.div>
                    );
                  })
                )}

                {isTyping && (
                  <div
                    className="text-xs px-3 py-2 rounded-xl self-start flex items-center gap-2 border text-(--text-muted)"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      borderColor: 'var(--border-color)'
                    }}
                  >
                    <span className="inline-block w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                    <span>Preparing simulated response...</span>
                  </div>
                )}
              </div>

              {/* Quick Prompts Bar */}
              <div
                className="flex gap-2 px-4 py-2 border-t overflow-x-auto scrollbar-none"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--surface-elevated)'
                }}
              >
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessageText(prompt)}
                    disabled={isTyping}
                    className="text-[11px] px-3 py-1 rounded-full whitespace-nowrap cursor-pointer transition-colors border text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted) disabled:opacity-50"
                    style={{
                      backgroundColor: 'var(--surface-primary)',
                      borderColor: 'var(--border-color)'
                    }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Message Composer */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessageText(inputVal);
                }}
                className="flex items-center gap-2 border-t p-2.5"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--surface-primary)'
                }}
              >
                <input
                  type="text"
                  aria-label="Message for simulated UX assistant"
                  placeholder="Ask about WCAG contrast, Figma layers, or Bento grids..."
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="flex-1 bg-transparent text-xs px-3 py-1.5 text-(--text-primary) placeholder:text-(--text-muted) focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!inputVal.trim() || isTyping}
                  aria-label="Send message"
                  className="btn-studio-primary px-3.5 py-2 rounded-xl cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 text-xs font-semibold"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Tool Page Display Ad Placement (Below Interactive Simulators) */}
      <DisplayAd slotKey="tools" />
    </div>
  );
}
