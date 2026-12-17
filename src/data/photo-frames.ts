const teamDimensions = { width: 1170, height: 780 };

export const institutionalPhotos = {
  crest: {
    src: '/images/brand/aceff-crest-v2.webp',
    width: 136,
    height: 136
  },
  hero: {
    src: '/images/hero/hero-champion.webp',
    srcSet:
      '/images/hero/hero-champion-640.webp 640w, /images/hero/hero-champion-800.webp 800w, /images/hero/hero-champion.webp 1170w',
    ...teamDimensions
  },
  directors: {
    src: '/images/institutional/idealizadores.webp',
    srcSet:
      '/images/thumbnails/idealizadores-thumb.webp 475w, /images/institutional/idealizadores.webp 1080w',
    width: 1080,
    height: 1363
  },
  community: {
    src: '/images/institutional/familia-aceffut.webp',
    srcSet:
      '/images/thumbnails/familia-aceffut-thumb.webp 600w, /images/institutional/familia-aceffut.webp 1170w',
    ...teamDimensions
  },
  groupTraining: {
    src: '/images/institutional/treino-quadra.webp',
    srcSet:
      '/images/thumbnails/treino-quadra-thumb.webp 600w, /images/institutional/treino-quadra.webp 1920w',
    width: 1920,
    height: 1920
  },
  coaching: {
    src: '/images/institutional/treinador-orientacao.webp',
    srcSet:
      '/images/thumbnails/treinador-orientacao-320.webp 320w, /images/thumbnails/treinador-orientacao-thumb.webp 480w, /images/institutional/treinador-orientacao.webp 1080w',
    width: 1080,
    height: 1350
  }
} as const;

export function photoDimensions(src: string) {
  const photo = Object.values(institutionalPhotos).find(
    (candidate) => candidate.src === src
  );
  return photo ? { width: photo.width, height: photo.height } : {};
}

export function isBrandImage(src: string) {
  return /^\/images\/(brand|sponsors)\//.test(src);
}
