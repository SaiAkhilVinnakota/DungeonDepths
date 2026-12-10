import Phaser from 'phaser';
import { decodePixelArt } from '../../shared/decodePixelArt';

const hunterAsset = 'smoke-hunter';
const hunterPalette = {
  '#': 0x14111e,
  h: 0x678290,
  c: 0x3d5366,
  f: 0xc79b7a,
  s: 0xb9cbd1,
  g: 0xd0a362,
  b: 0x514048,
};

export class SmokeScene extends Phaser.Scene {
  constructor() {
    super('smoke');
  }

  preload(): void {
    this.load.text(
      hunterAsset,
      `${import.meta.env.BASE_URL}assets/smoke-hunter.txt`,
    );
  }

  create(): void {
    const centerX = this.scale.width / 2;
    const backdrop = this.add.graphics();

    backdrop.fillStyle(0x211a28).fillRect(14, 14, 372, 232);
    backdrop.lineStyle(1, 0x493944).strokeRect(14, 14, 372, 232);
    backdrop.fillStyle(0x382c39).fillRect(132, 176, 136, 28);
    backdrop
      .fillStyle(0x191520)
      .fillRect(150, 118, 100, 72)
      .fillRect(160, 108, 80, 10);
    backdrop.fillStyle(0x51404a).fillRect(146, 190, 108, 3);
    backdrop
      .fillStyle(0xae7452)
      .fillRect(137, 150, 5, 8)
      .fillRect(258, 150, 5, 8);

    this.add
      .text(centerX, 33, 'Dungeon Depths:\nHunter Synergy', {
        fontFamily: 'Georgia, serif',
        fontSize: '27px',
        color: '#f1dfbd',
        align: 'center',
      })
      .setOrigin(0.5, 0);

    this.drawHunter(centerX, 110);

    this.add
      .text(centerX, 220, 'Phaser initialized', {
        fontFamily: 'monospace',
        fontSize: '11px',
        color: '#c5ab94',
      })
      .setOrigin(0.5, 0);
  }

  private drawHunter(centerX: number, top: number): void {
    const pixelSize = 5;
    const source: unknown = this.cache.text.get(hunterAsset);
    if (typeof source !== 'string') {
      throw new Error('The smoke scene could not load its hunter sprite.');
    }

    const rows = decodePixelArt(source, hunterPalette);
    const left = centerX - (rows[0].length * pixelSize) / 2;
    const sprite = this.add.graphics();

    rows.forEach((row, y) => {
      row.forEach((color, x) => {
        if (color !== null) {
          sprite
            .fillStyle(color)
            .fillRect(
              left + x * pixelSize,
              top + y * pixelSize,
              pixelSize,
              pixelSize,
            );
        }
      });
    });
  }
}
