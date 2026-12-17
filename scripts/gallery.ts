import { galleryItems } from '../src/data/gallery';
import { sportCategories, type FormationMedia } from '../src/data/categories';
import { existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { includesGalleryPreview } from './preview-modes';
import {
  GalleryInventorySchema,
  galleryMediumThumbnailWidth,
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
  const gallery = selectGallery(
    GalleryInventorySchema.parse(galleryItems),
    includesGalleryPreview(mode)
  );
  return {
    ...gallery,
    full: gallery.full.map((photo) => {
      const thumbnailMedium = getMediumThumbnail(photo.thumbnailSmall);
      return existsSync(join('public', thumbnailMedium))
        ? { ...photo, thumbnailMedium }
        : photo;
    })
  };
}

function getMediumThumbnail(thumbnailSmall: string) {
  return thumbnailSmall.replace(
    /-320\.webp$/,
    `-${galleryMediumThumbnailWidth}.webp`
  );
}

function selectFormationMedia(
  items: GalleryItem[],
  demo: boolean
): FormationMedia {
  const inventory = new Map(items.map((photo) => [photo.id, photo]));
  const photos = sportCategories.flatMap(({ photoId, photoApproved }) => {
    if (!demo && !photoApproved) return [];
    const photo = inventory.get(photoId);
    if (!photo)
      throw new Error(`Foto da Formação ausente no inventário: ${photoId}`);

    const {
      id,
      alt,
      thumbnail,
      thumbnailSmall,
      thumbnailWidth,
      width,
      height
    } = photo;
    return [
      { id, alt, thumbnail, thumbnailSmall, thumbnailWidth, width, height }
    ];
  });
  return { photos, demo };
}

export function getFormationMedia(mode: string): FormationMedia {
  return selectFormationMedia(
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
  const inventory = GalleryInventorySchema.parse(galleryItems);
  const formationThumbnails = new Set(
    selectFormationMedia(inventory, false).photos.flatMap(
      ({ thumbnail, thumbnailSmall }) => [thumbnail, thumbnailSmall]
    )
  );
  for (const photo of inventory) {
    if (photo.publicationApproved) continue;
    rmSync(join(outputDir, getMediumThumbnail(photo.thumbnailSmall)), {
      force: true
    });
    for (const field of ['src', 'thumbnail', 'thumbnailSmall'] as const) {
      if (formationThumbnails.has(photo[field])) continue;
      if (field === 'thumbnailSmall' || !photo.sharedAssets?.includes(field)) {
        rmSync(join(outputDir, photo[field]), { force: true });
      }
    }
  }
}
