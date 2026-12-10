import Phaser from 'phaser';
import { SmokeScene } from './scenes/SmokeScene';

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game',
  width: 400,
  height: 260,
  backgroundColor: '#100e16',
  pixelArt: true,
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: SmokeScene,
};
