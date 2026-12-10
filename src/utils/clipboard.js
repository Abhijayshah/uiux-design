/**
 * Copies text to the clipboard using navigator.clipboard with an execCommand fallback.
 * @param {string} text
 * @returns {Promise<{ ok: boolean, error?: string }>}
 */
export async function copyTextToClipboard(text) {
  if (!text) {
    return { ok: false, error: 'Nothing to copy.' };
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return { ok: true };
    }
  } catch {
    // Fall through to legacy textarea copy when Clipboard API is restricted.
  }

  try {
    if (typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (copied) {
        return { ok: true };
      }
    }
    return { ok: false, error: 'Clipboard access unavailable in this browser context.' };
  } catch {
    return { ok: false, error: 'Failed to copy to clipboard.' };
  }
}
