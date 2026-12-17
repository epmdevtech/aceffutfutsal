import { useEffect, useRef, useState } from 'react';

const copyMessages = {
  idle: '',
  success: 'Mensagem copiada!',
  error: 'Copie a mensagem manualmente.'
};

export function useCopyableText(text: string, resetAfterMs?: number) {
  const [copyState, setCopyState] = useState<keyof typeof copyMessages>('idle');
  const messageText = useRef<HTMLParagraphElement>(null);
  const attempt = useRef(0);
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      window.clearTimeout(resetTimer.current);
      attempt.current += 1;
    };
  }, []);

  async function copyMessage() {
    const currentAttempt = ++attempt.current;
    window.clearTimeout(resetTimer.current);
    setCopyState('idle');

    try {
      await navigator.clipboard.writeText(text);
      if (currentAttempt !== attempt.current) return;
      setCopyState('success');
      if (resetAfterMs !== undefined) {
        resetTimer.current = window.setTimeout(
          () => setCopyState('idle'),
          resetAfterMs
        );
      }
    } catch {
      if (currentAttempt !== attempt.current) return;
      const selection = window.getSelection();
      if (selection && messageText.current) {
        const range = document.createRange();
        range.selectNodeContents(messageText.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setCopyState('error');
    }
  }

  return {
    messageText,
    copyState,
    copyStatus: copyMessages[copyState],
    copyMessage
  };
}
