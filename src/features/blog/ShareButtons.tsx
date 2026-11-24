import React, { useState } from 'react';
import { Share2, Check, Copy, MessageCircle } from 'lucide-react';

interface ShareButtonsProps {
  title: string;
  slug: string;
}

export const ShareButtons: React.FC<ShareButtonsProps> = ({ title, slug }) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle'
  );

  const siteUrl =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://aceffutfutsal.com.br';
  const postUrl = `${siteUrl}/noticias/${slug}`;

  const shareWhatsApp = () => {
    const text = encodeURIComponent(
      `${title}\n\nLeia no site da ACEFF Futsal:\n${postUrl}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const shareFacebook = () => {
    const url = encodeURIComponent(postUrl);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const shareTwitter = () => {
    const text = encodeURIComponent(title);
    const url = encodeURIComponent(postUrl);
    window.open(
      `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(postUrl);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3 py-4 border-t border-b border-slate-800">
      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mr-2">
        <Share2 className="w-4 h-4 text-amber-500" />
        <span>Compartilhar:</span>
      </span>

      <button
        type="button"
        onClick={shareWhatsApp}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-600/10 hover:bg-green-600/20 text-green-400 border border-green-600/30 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
        aria-label="Compartilhar no WhatsApp"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        <span>WhatsApp</span>
      </button>

      <button
        type="button"
        onClick={shareFacebook}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-600/30 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Compartilhar no Facebook"
      >
        <span>Facebook</span>
      </button>

      <button
        type="button"
        onClick={shareTwitter}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
        aria-label="Compartilhar no X (Twitter)"
      >
        <span>X / Twitter</span>
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-semibold transition-colors ml-auto focus:outline-none focus:ring-2 focus:ring-amber-500"
        aria-label="Copiar link da notícia"
      >
        {copyStatus === 'copied' ? (
          <>
            <Check className="w-3.5 h-3.5 text-green-400" />
            <span className="text-green-400">Link Copiado!</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            <span>Copiar Link</span>
          </>
        )}
      </button>
      <p
        role="status"
        className={
          copyStatus === 'error'
            ? 'w-full break-all text-sm text-slate-200'
            : 'sr-only'
        }
      >
        {copyStatus === 'copied' && 'Link copiado.'}
        {copyStatus === 'error' && (
          <>
            Selecione e copie o link manualmente. <span>{postUrl}</span>
          </>
        )}
      </p>
    </div>
  );
};
