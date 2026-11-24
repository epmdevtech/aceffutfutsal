import { z } from 'zod';
import { GALLERY_CATEGORIES, type GalleryItem } from '../../data/gallery';

export const GalleryItemSchema = z.object({
  id: z.string().trim().min(1),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  alt: z.string().trim().min(1),
  category: z.enum(GALLERY_CATEGORIES).exclude(['Todos']),
  src: z
    .string()
    .startsWith('/images/')
    .min('/images/'.length + 1),
  thumbnail: z
    .string()
    .startsWith('/images/thumbnails/')
    .min('/images/thumbnails/'.length + 1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  featured: z.boolean(),
  tags: z.array(z.string())
}) satisfies z.ZodType<GalleryItem>;

export const GalleryInventorySchema = z.array(GalleryItemSchema).nonempty();
