import { existsSync, lstatSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import {
  sponsorInventorySchema,
  type SponsorWall
} from '../src/content/schemas/sponsors';
import { sponsors } from '../src/data/sponsors';

export const SPONSOR_DEMO_MODE = 'sponsor-demo';

export function prepareSponsorWall(
  inventory: unknown,
  publicDir: string,
  showDemonstration = false
): SponsorWall {
  const records = sponsorInventorySchema.parse(inventory);
  const approved = records
    .filter(
      ({ status, publicationApproved }) =>
        status === 'confirmed' && publicationApproved
    )
    .sort(
      (a, b) => (a.displayOrder ?? Infinity) - (b.displayOrder ?? Infinity)
    );

  const approvedFiles = new Set(
    approved.flatMap(({ logo }) =>
      logo?.approved ? [logo.src.split('/').pop()] : []
    )
  );
  const logoDirectory = join(publicDir, 'images', 'sponsors');

  if (existsSync(logoDirectory)) {
    if (!lstatSync(logoDirectory).isDirectory()) {
      throw new Error('public/images/sponsors deve ser um diretório regular');
    }
    for (const entry of readdirSync(logoDirectory, { withFileTypes: true })) {
      if (!entry.isFile() || !approvedFiles.has(entry.name)) {
        throw new Error(
          `Arquivo de marca sem aprovação de publicação: ${entry.name}`
        );
      }
    }
  }

  return {
    published: approved.map(({ id, name, officialUrl, logo }) => ({
      id,
      name,
      url: officialUrl,
      logo:
        logo?.approved && existsSync(join(publicDir, logo.src))
          ? { src: logo.src, width: logo.width, height: logo.height }
          : undefined
    })),
    demonstration: showDemonstration
      ? records
          .filter(({ status }) => status === 'pending')
          .map(({ id, name }) => ({ id, name }))
      : []
  };
}

export function getSponsorWall(mode: string): SponsorWall {
  return prepareSponsorWall(sponsors, 'public', mode === SPONSOR_DEMO_MODE);
}
