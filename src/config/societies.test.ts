import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { STRIP_LOGO_HEIGHT_PX, STRIP_SOCIETIES } from './societies';

function webpSize(file: string): { width: number; height: number } {
  const bytes = readFileSync(file);
  const chunk = bytes.toString('ascii', 12, 16);
  if (chunk === 'VP8X') {
    return { width: 1 + bytes.readUIntLE(24, 3), height: 1 + bytes.readUIntLE(27, 3) };
  }
  if (chunk === 'VP8L') {
    const bits = bytes.readUInt32LE(21);
    return { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff) };
  }
  if (chunk === 'VP8 ') {
    return { width: bytes.readUInt16LE(26) & 0x3fff, height: bytes.readUInt16LE(28) & 0x3fff };
  }
  throw new Error(`${file} is not a WebP file`);
}

const fileFor = (assetUrl: string) => path.join(process.cwd(), assetUrl);

describe('strip logos', () => {
  it.each(STRIP_SOCIETIES.map((society) => [society.name, society] as const))(
    '%s declares the real image size',
    (_name, society) => {
      expect(webpSize(fileFor(society.src))).toEqual({ width: society.width, height: society.height });
    },
  );

  it('all share one height', () => {
    expect(new Set(STRIP_SOCIETIES.map((society) => society.height))).toEqual(new Set([STRIP_LOGO_HEIGHT_PX]));
  });
});
