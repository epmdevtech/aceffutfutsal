import { useRef, useState } from 'react';

export function useCopyableText(text: string) {
  const [copyStatus, setCopyStatus] = useState('');
  const messageText = useRef<HTMLParagraphElement>(null);

  async function copyMessage() {
    setCopyStatus('');
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus('Mensagem copiada!');
    } catch {
      const selection = window.getSelection();
      if (selection && messageText.current) {
        const range = document.createRange();
        range.selectNodeContents(messageText.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setCopyStatus('Copie a mensagem manualmente.');
    }
  }

  return { messageText, copyStatus, copyMessage };
}
