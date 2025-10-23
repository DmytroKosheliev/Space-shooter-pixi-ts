import * as PIXI from 'pixi.js';
import { clamp, } from '@/core/math';
import { SPEED_PPS, GAME_WIDTH } from '@/core/config';
import { Input } from '@/core/input';

export class Player extends PIXI.Container {
  public sprite: PIXI.Sprite;
  private halfW: number;

  constructor(x: number, y: number, tex: PIXI.Texture) {
    super();
    this.sprite = new PIXI.Sprite(tex);
    this.sprite.anchor.set(0.5);
    const targetH = 110;
    const k = targetH / this.sprite.height;
    this.sprite.scale.set(k);
    this.addChild(this.sprite);
    this.position.set(x, y);
    this.halfW = this.sprite.width / 2;
  }

  update(dt: number, input: Input) {
    const dx = input.getDirX() * SPEED_PPS * (dt / 60);
    this.x = clamp(this.x + dx, this.halfW, GAME_WIDTH - this.halfW);
  }

  getMuzzle(): PIXI.Point {
    const noseY = this.y - this.sprite.height * 0.5 + 6;
    return new PIXI.Point(this.x, noseY);
  }
}
