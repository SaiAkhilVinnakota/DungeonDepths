export function decodePixelArt(
  source: string,
  palette: Readonly<Partial<Record<string, number>>>,
): [Array<number | null>, ...Array<Array<number | null>>] {
  const [firstRow = '', ...otherRows] = source
    .replace(/\r?\n$/, '')
    .split(/\r?\n/);
  if (
    firstRow.length === 0 ||
    otherRows.some((row) => row.length !== firstRow.length)
  ) {
    throw new Error('Pixel art must contain non-empty rows of equal width.');
  }

  function decodeRow(row: string): Array<number | null> {
    return row.split('').map((symbol) => {
      if (symbol === '.') {
        return null;
      }

      const color = palette[symbol];
      if (color === undefined) {
        throw new Error(`Unknown pixel art symbol: ${JSON.stringify(symbol)}.`);
      }

      return color;
    });
  }

  return [decodeRow(firstRow), ...otherRows.map(decodeRow)];
}
