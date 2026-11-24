import { z } from 'zod';

const officialUrl = z
  .string()
  .url()
  .refine((value) => {
    if (!URL.canParse(value)) return false;
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  }, 'Informe uma URL HTTPS sem credenciais');

const sponsorLogo = z.object({
  src: z
    .string()
    .regex(/^\/images\/sponsors\/[a-z\d][a-z\d-]*\.(svg|png|webp)$/),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  approved: z.boolean()
});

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
  logo?: Omit<NonNullable<SponsorRecord['logo']>, 'approved'>;
}

export interface SponsorWall {
  published: SponsorTile[];
  demonstration: Pick<SponsorTile, 'id' | 'name'>[];
}
