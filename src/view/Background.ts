import * as PIXI from 'pixi.js';
import { GAME_WIDTH, GAME_HEIGHT } from '@/core/config';

export class Background extends PIXI.Container {
  private sprite: PIXI.Sprite;
  constructor(tex: PIXI.Texture) {
    super();
    this.sprite = new PIXI.Sprite(tex);
    this.sprite.anchor.set(0.5);
    this.addChild(this.sprite);
    this.resize(GAME_WIDTH, GAME_HEIGHT);
  }
  resize(w: number, h: number) {
    this.sprite.position.set(w/2, h/2);
    const sx = w / this.sprite.texture.width;
    const sy = h / this.sprite.texture.height;
    this.sprite.scale.set(Math.max(sx, sy));
  }
}
