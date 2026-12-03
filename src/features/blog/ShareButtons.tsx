import React, { useState } from 'react';
import { Share2, Check, Copy, MessageCircle } from 'lucide-react';
import { buildCanonicalUrl, getRuntimeSiteUrl } from '@/app/site-metadata';

interface ShareButtonsProps {
  title: string;
  slug: string;
}

export const ShareButtons: React.FC<ShareButtonsProps> = ({ title, slug }) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle'
  );

  const siteUrl = getRuntimeSiteUrl();
  const postUrl = buildCanonicalUrl(siteUrl, `/noticias/${slug}`);

  const shareWhatsApp = () => {
    const text = encodeURIComponent(
      `${title}\n\nLeia no site da Aceffut:\n${postUrl}`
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
    <div className="flex flex-wrap items-center gap-2 sm:gap-3 py-4 border-t border-b border-line">
      <span className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-1.5 mr-2">
        <Share2 className="w-4 h-4 text-accent" />
        <span>Compartilhar:</span>
      </span>

      <button
        type="button"
        onClick={shareWhatsApp}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-accent-soft text-accent border border-line text-xs font-semibold transition-colors"
        aria-label="Compartilhar no WhatsApp"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        <span>WhatsApp</span>
      </button>

      <button
        type="button"
        onClick={shareFacebook}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-accent-soft text-accent border border-line text-xs font-semibold transition-colors"
        aria-label="Compartilhar no Facebook"
      >
        <span>Facebook</span>
      </button>

      <button
        type="button"
        onClick={shareTwitter}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-soft hover:bg-accent-soft text-foreground border border-line text-xs font-semibold transition-colors"
        aria-label="Compartilhar no X (Twitter)"
      >
        <span>X</span>
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className="ml-auto inline-flex items-center gap-1.5 rounded-control border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-accent transition-colors hover:bg-accent-soft"
        aria-label={
          copyStatus === 'copied'
            ? 'Link copiado. Copiar link da notícia novamente'
            : 'Copiar link da notícia'
        }
      >
        {copyStatus === 'copied' ? (
          <>
            <Check className="w-3.5 h-3.5 text-success" />
            <span className="text-success">Link copiado</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            <span>Copiar link</span>
          </>
        )}
      </button>
      <p
        role="status"
        className={
          copyStatus === 'error'
            ? 'w-full break-all text-sm text-foreground'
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
