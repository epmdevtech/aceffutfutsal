export const SPONSOR_DEMO_MODE = 'sponsor-demo';
export const GALLERY_DEMO_MODE = 'gallery-demo';
export const PROTOTYPE_MODE = 'prototype';

export const previewModes = [
  SPONSOR_DEMO_MODE,
  GALLERY_DEMO_MODE,
  PROTOTYPE_MODE
];

export function includesGalleryPreview(mode: string) {
  return mode === GALLERY_DEMO_MODE || mode === PROTOTYPE_MODE;
}
