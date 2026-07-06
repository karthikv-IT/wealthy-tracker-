import { useEffect } from 'react';

// Registers global keyboard shortcuts.
// shortcuts: [{ combo: 'n', handler: fn, ignoreInInputs: true }]
export function useKeyboardShortcuts(shortcuts = []) {
  useEffect(() => {
    function handleKeyDown(e) {
      const tag = document.activeElement?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable;

      for (const s of shortcuts) {
        const keys = s.combo.split('+').map((k) => k.trim().toLowerCase());
        const wantsMeta = keys.includes('ctrl') || keys.includes('cmd');
        const mainKey = keys[keys.length - 1];

        const metaOk = wantsMeta ? e.ctrlKey || e.metaKey : !e.ctrlKey && !e.metaKey;
        const keyOk = e.key.toLowerCase() === mainKey;

        if (keyOk && metaOk) {
          if (isTyping && s.ignoreInInputs !== false) continue;
          e.preventDefault();
          s.handler(e);
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
}
