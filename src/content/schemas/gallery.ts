import { z } from 'zod';

export const PHOTO_CATEGORIES = [
  'Campeonatos',
  'Jogos',
  'Comemorações',
  'Atletas',
  'Institucional'
] as const;
export const GALLERY_CATEGORIES = ['Todos', ...PHOTO_CATEGORIES] as const;
export const galleryMediumThumbnailWidth = 432;
export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export const GalleryItemSchema = z.object({
  id: z.string().trim().min(1),
  alt: z.string().trim().min(1),
  caption: z.string().trim().min(1).optional(),
  categories: z
    .array(z.enum(PHOTO_CATEGORIES))
    .nonempty()
    .refine(
      (items) => new Set(items).size === items.length,
      'Categorias repetidas'
    ),
  src: z.string().regex(/^\/images\/(?:[\w-]+\/)+[\w-]+\.webp$/),
  thumbnail: z.string().regex(/^\/images\/thumbnails\/[\w-]+\.webp$/),
  thumbnailSmall: z.string().regex(/^\/images\/thumbnails\/[\w-]+-320\.webp$/),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  thumbnailWidth: z.number().int().positive(),
  homeOrder: z.number().int().positive().optional(),
  publicationApproved: z.boolean(),
  sharedAssets: z.array(z.enum(['src', 'thumbnail'])).optional(),
  focalPoint: z
    .tuple([z.number().min(0).max(100), z.number().min(0).max(100)])
    .optional()
});

export const GalleryInventorySchema = z
  .array(GalleryItemSchema)
  .nonempty()
  .superRefine((photos, context) => {
    for (const field of [
      'id',
      'src',
      'thumbnail',
      'thumbnailSmall',
      'homeOrder'
    ] as const) {
      const values = new Set<string | number>();
      photos.forEach((photo, index) => {
        const value = photo[field];
        if (value === undefined) return;
        if (values.has(value)) {
          context.addIssue({
            code: 'custom',
            message: 'Valor repetido no inventário',
            path: [index, field]
          });
        }
        values.add(value);
      });
    }
  });

export type GalleryItem = z.infer<typeof GalleryItemSchema>;
export type GalleryPhoto = Omit<
  GalleryItem,
  'publicationApproved' | 'homeOrder' | 'sharedAssets'
> & { thumbnailMedium?: string };
export interface Gallery {
  home: GalleryPhoto[];
  full: GalleryPhoto[];
  demo: boolean;
}
