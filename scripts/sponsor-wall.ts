import {
  copyFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync
} from 'node:fs';
import { dirname, join } from 'node:path';
import {
  sponsorInventorySchema,
  sponsorPreviewSchema,
  type SponsorTile,
  type SponsorWall
} from '../src/content/schemas/sponsors';
import { sponsors } from '../src/data/sponsors';
import { PROTOTYPE_MODE, SPONSOR_DEMO_MODE } from './preview-modes';

const previewInput = 'build/sponsor-input';
const logoFolder = 'images/sponsors';

function imageDimensions(file: string): [number, number] | undefined {
  const content = readFileSync(file);
  if (file.endsWith('.png')) {
    if (
      content.length >= 33 &&
      content.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex')) &&
      content.toString('ascii', 12, 16) === 'IHDR'
    ) {
      return [content.readUInt32BE(16), content.readUInt32BE(20)];
    }
  } else if (file.endsWith('.webp')) {
    if (
      content.length < 30 ||
      content.toString('ascii', 0, 4) !== 'RIFF' ||
      content.toString('ascii', 8, 12) !== 'WEBP'
    )
      return;
    switch (content.toString('ascii', 12, 16)) {
      case 'VP8X':
        return [1 + content.readUIntLE(24, 3), 1 + content.readUIntLE(27, 3)];
      case 'VP8L': {
        if (content[20] !== 0x2f) return;
        const size = content.readUInt32LE(21);
        return [1 + (size & 0x3fff), 1 + ((size >>> 14) & 0x3fff)];
      }
      case 'VP8 ':
        if (content.subarray(23, 26).toString('hex') !== '9d012a') return;
        return [
          content.readUInt16LE(26) & 0x3fff,
          content.readUInt16LE(28) & 0x3fff
        ];
    }
  } else {
    const svg = content.toString('utf8');
    const root = svg.match(/<svg\b[^>]*>/i)?.[0];
    if (
      !root ||
      /<!|<\?(?!xml\s)|<\/?(?:[\w.-]+:)?(?:script|style|foreignObject|image|a|animate\w*|set)\b|\s(?:[\w.-]+:)?on[\w-]+\s*=|@import|\\|&/i.test(
        svg
      ) ||
      [...svg.matchAll(/\b(?:href|src)\s*=\s*(['"])([\s\S]*?)\1/gi)].some(
        ([, , value]) => !value.trim().startsWith('#')
      ) ||
      [...svg.matchAll(/url\(\s*['"]?([^)'"]+)/gi)].some(
        ([, value]) => !value.startsWith('#')
      )
    )
      throw new Error(`SVG de marca contém conteúdo não permitido: ${file}`);
    const width = root.match(/\swidth\s*=\s*['"](\d+)(?:px)?['"]/i)?.[1];
    const height = root.match(/\sheight\s*=\s*['"](\d+)(?:px)?['"]/i)?.[1];
    if (width && height) return [Number(width), Number(height)];
    const viewBox = root.match(/\sviewBox\s*=\s*['"]([^'"]+)['"]/i)?.[1];
    const [, , viewWidth, viewHeight] =
      viewBox
        ?.trim()
        .split(/[\s,]+/)
        .map(Number) ?? [];
    if (viewWidth && viewHeight) return [viewWidth, viewHeight];
  }
}

function verifyArtwork(
  directory: string,
  { src, width, height }: SponsorTile['logo']
) {
  const file = join(directory, src);
  if (!existsSync(file)) return false;
  if (!lstatSync(file).isFile())
    throw new Error(`Arquivo de marca irregular: ${src}`);
  const dimensions = imageDimensions(file);
  if (dimensions?.[0] !== width || dimensions[1] !== height) {
    throw new Error(`Formato ou dimensões divergentes para a marca: ${src}`);
  }
  return true;
}

export function prepareSponsorWall(
  inventory: unknown,
  publicDir: string,
  preview?: { directory: string; inventory: unknown }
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
    approved.flatMap(({ logo }) => (logo?.approved ? [logo.src] : []))
  );
  const logoDirectory = join(publicDir, logoFolder);

  if (existsSync(logoDirectory)) {
    if (!lstatSync(logoDirectory).isDirectory()) {
      throw new Error('public/images/sponsors deve ser um diretório regular');
    }
    for (const entry of readdirSync(logoDirectory, { withFileTypes: true })) {
      if (
        !entry.isFile() ||
        !approvedFiles.has(`/${logoFolder}/${entry.name}`)
      ) {
        throw new Error(
          `Arquivo de marca sem aprovação de publicação: ${entry.name}`
        );
      }
    }
  }

  const published = approved.flatMap(({ id, name, officialUrl, logo }) => {
    if (!logo?.approved || !verifyArtwork(publicDir, logo)) return [];
    const { src, width, height, visualWidth } = logo;
    return [
      { id, name, url: officialUrl, logo: { src, width, height, visualWidth } }
    ];
  });

  const demonstration: SponsorTile[] = [];
  if (preview) {
    const pending = new Map(
      records
        .filter(({ status }) => status === 'pending')
        .map(({ id, name }) => [id, name])
    );
    const promoted = new Map(published.map(({ id, logo }) => [id, logo.src]));
    const usedFiles = new Set(approvedFiles);
    for (const {
      id,
      src,
      width,
      height,
      visualWidth
    } of sponsorPreviewSchema.parse(preview.inventory)) {
      if (promoted.get(id) === src) continue;
      const name = pending.get(id);
      if (
        !name ||
        usedFiles.has(src) ||
        !verifyArtwork(preview.directory, { src, width, height })
      ) {
        throw new Error(
          `Entrada de demonstração inválida ou sem arquivo: ${id}`
        );
      }
      pending.delete(id);
      usedFiles.add(src);
      demonstration.push({
        id,
        name,
        logo: { src, width, height, visualWidth }
      });
    }
  }

  return { published, demonstration };
}

export function getSponsorWall(mode: string): SponsorWall {
  const manifest = join(previewInput, 'manifest.json');
  const preview =
    (mode === SPONSOR_DEMO_MODE || mode === PROTOTYPE_MODE) &&
    existsSync(manifest)
      ? {
          directory: previewInput,
          inventory: JSON.parse(readFileSync(manifest, 'utf8'))
        }
      : undefined;
  return prepareSponsorWall(sponsors, 'public', preview);
}

export function copySponsorPreviewAssets(wall: SponsorWall, outputDir: string) {
  for (const {
    logo: { src }
  } of wall.demonstration) {
    const target = join(outputDir, src);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(join(previewInput, src), target);
  }
}
