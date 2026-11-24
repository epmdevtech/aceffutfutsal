import { galleryItems } from '../src/data/gallery';
import { existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { includesGalleryPreview } from './preview-modes';
import {
  GalleryInventorySchema,
  type Gallery,
  type GalleryItem
} from '../src/content/schemas/gallery';

export function selectGallery(items: GalleryItem[], demo = false): Gallery {
  const eligible = items.filter((photo) => demo || photo.publicationApproved);
  const editorial = eligible
    .filter((photo) => photo.homeOrder !== undefined)
    .sort((a, b) => (a.homeOrder ?? 0) - (b.homeOrder ?? 0));
  const home = [...new Set([...editorial, ...eligible])].slice(0, 6);
  const toPhoto = (photo: GalleryItem) => {
    const {
      id,
      alt,
      caption,
      categories,
      src,
      thumbnail,
      thumbnailSmall,
      width,
      height,
      thumbnailWidth,
      focalPoint
    } = photo;
    return {
      id,
      alt,
      caption,
      categories,
      src,
      thumbnail,
      thumbnailSmall,
      width,
      height,
      thumbnailWidth,
      focalPoint
    };
  };
  return {
    home: home.map(toPhoto),
    full: eligible.length > home.length ? eligible.map(toPhoto) : [],
    demo
  };
}

export function getGallery(mode: string): Gallery {
  return selectGallery(
    GalleryInventorySchema.parse(galleryItems),
    includesGalleryPreview(mode)
  );
}

export function validateGallery(): void {
  for (const {
    id,
    src,
    thumbnail,
    thumbnailSmall
  } of GalleryInventorySchema.parse(galleryItems)) {
    for (const file of [src, thumbnail, thumbnailSmall]) {
      if (!existsSync(join('public', file))) {
        throw new Error(`Arquivo ausente na galeria (${id}): ${file}`);
      }
    }
  }
}

export function removeUnapprovedGalleryAssets(outputDir: string): void {
  for (const photo of GalleryInventorySchema.parse(galleryItems)) {
    if (photo.publicationApproved) continue;
    for (const field of ['src', 'thumbnail', 'thumbnailSmall'] as const) {
      if (field === 'thumbnailSmall' || !photo.sharedAssets?.includes(field)) {
        rmSync(join(outputDir, photo[field]), { force: true });
      }
    }
  }
}
