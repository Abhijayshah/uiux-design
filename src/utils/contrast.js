const HEX_3_RE = /^#([0-9a-f]{3})$/i;
const HEX_6_RE = /^#([0-9a-f]{6})$/i;

/**
 * Validates and expands 3-digit or 6-digit hex colors into #rrggbb format.
 * Returns null when input is not a valid hex color.
 */
export function normalizeHex(hex) {
  if (typeof hex !== 'string') return null;
  const trimmed = hex.trim();
  if (HEX_6_RE.test(trimmed)) {
    return trimmed.toLowerCase();
  }
  const shortMatch = trimmed.match(HEX_3_RE);
  if (shortMatch) {
    const [r, g, b] = shortMatch[1].split('');
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return null;
}

export function isValidHex(hex) {
  return normalizeHex(hex) !== null;
}

function hexToRgb(hex) {
  const normalized = normalizeHex(hex);
  if (!normalized) return null;
  return {
    r: parseInt(normalized.slice(1, 3), 16),
    g: parseInt(normalized.slice(3, 5), 16),
    b: parseInt(normalized.slice(5, 7), 16)
  };
}

function getRelativeLuminance({ r, g, b }) {
  const [rl, gl, bl] = [r, g, b].map((channel) => {
    const srgb = channel / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  });
  return rl * 0.2126 + gl * 0.7152 + bl * 0.0722;
}

/**
 * Computes WCAG 2.1 contrast ratio between two hex colors (1 to 21).
 * Returns null if either color is invalid.
 */
export function calculateContrastRatio(bgHex, fgHex) {
  const bgRgb = hexToRgb(bgHex);
  const fgRgb = hexToRgb(fgHex);
  if (!bgRgb || !fgRgb) return null;

  const l1 = getRelativeLuminance(bgRgb);
  const l2 = getRelativeLuminance(fgRgb);
  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  return parseFloat(ratio.toFixed(2));
}

export function getWcagCompliance(ratio) {
  if (ratio === null) {
    return { aaNormal: false, aaLarge: false, aaaNormal: false, aaaLarge: false };
  }
  return {
    aaNormal: ratio >= 4.5,
    aaLarge: ratio >= 3.0,
    aaaNormal: ratio >= 7.0,
    aaaLarge: ratio >= 4.5
  };
}
