import { describe, expect, it } from 'vitest';
import { decodePixelArt } from '../src/shared/decodePixelArt';

const palette = { a: 0xab1234, b: 0x000000 };

describe('decodePixelArt', () => {
  it('decodes colors and transparent pixels in row order, including black', () => {
    expect(decodePixelArt('a.\n.b', palette)).toEqual([
      [0xab1234, null],
      [null, 0x000000],
    ]);
  });

  it('accepts Windows line endings and a final newline', () => {
    expect(decodePixelArt('a\r\nb\r\n', palette)).toEqual([
      [0xab1234],
      [0x000000],
    ]);
  });

  it.each(['', 'a\nab', 'a\n\nb'])(
    'rejects empty or ragged rows in %j',
    (source) => {
      expect(() => decodePixelArt(source, palette)).toThrow(
        'non-empty rows of equal width',
      );
    },
  );

  it('rejects symbols absent from the palette', () => {
    expect(() => decodePixelArt('x', palette)).toThrow(
      'Unknown pixel art symbol: "x".',
    );
  });
});
