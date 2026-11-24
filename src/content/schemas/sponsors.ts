import { z } from 'zod';

const officialUrl = z
  .string()
  .url()
  .refine((value) => {
    if (!URL.canParse(value)) return false;
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  }, 'Informe uma URL HTTPS sem credenciais');

export const sponsorArtworkSchema = z.object({
  src: z
    .string()
    .regex(/^\/images\/sponsors\/[a-z\d][a-z\d-]*\.(svg|png|webp)$/),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  source: officialUrl,
  variant: z.enum(['negative', 'monochrome', 'original']),
  visualWidth: z.number().int().min(50).max(100).optional()
});

const sponsorLogo = sponsorArtworkSchema.extend({ approved: z.boolean() });

export const sponsorPreviewSchema = z.array(
  sponsorArtworkSchema.extend({ id: z.string() })
);

export const sponsorRecordSchema = z.object({
  id: z.string().regex(/^[a-z\d]+(?:-[a-z\d]+)*$/),
  name: z.string().trim().min(1),
  status: z.enum(['pending', 'confirmed', 'inactive']),
  publicationApproved: z.boolean(),
  logo: sponsorLogo.optional(),
  officialUrl: officialUrl.optional(),
  displayOrder: z.number().int().nonnegative().optional(),
  handle: z.string().optional(),
  role: z.string().optional(),
  category: z.string().optional(),
  instagramUrl: z.string().optional(),
  statusNote: z.string().optional()
});

export const sponsorInventorySchema = z
  .array(sponsorRecordSchema)
  .superRefine((records, context) => {
    const ids = new Set<string>();
    records.forEach(({ id }, index) => {
      if (ids.has(id)) {
        context.addIssue({
          code: 'custom',
          message: 'Identificador duplicado',
          path: [index, 'id']
        });
      }
      ids.add(id);
    });
  });

export type SponsorRecord = z.infer<typeof sponsorRecordSchema>;

export interface SponsorTile {
  id: string;
  name: string;
  url?: string;
  logo: Pick<
    z.infer<typeof sponsorArtworkSchema>,
    'src' | 'width' | 'height' | 'visualWidth'
  >;
}

export interface SponsorWall {
  published: SponsorTile[];
  demonstration: SponsorTile[];
}
