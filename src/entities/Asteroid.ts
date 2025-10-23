import * as PIXI from 'pixi.js';
import { randRange, distance } from '@/core/math';
import { ASTEROID_MIN_SCALE, ASTEROID_MAX_SCALE, ASTEROID_PADDING, PLAYER_SAFE_RADIUS, GAME_HEIGHT } from '@/core/config';

export class Asteroid extends PIXI.Container {
  public sprite: PIXI.Sprite;
  public radius: number;
  private rotSpeed: number;
  private swayAmp: number;
  private swaySpeed: number;
  private swayPhase: number;
  private baseX: number;

  constructor(tex: PIXI.Texture, x: number, y: number, scale: number) {
    super();
    this.sprite = new PIXI.Sprite(tex);
    this.sprite.anchor.set(0.5);
    this.sprite.scale.set(scale);
    this.addChild(this.sprite);
    this.position.set(x, y);
    this.baseX = x;

    this.rotSpeed   = randRange(-0.015, 0.015);
    this.swayAmp    = randRange(6, 18);
    this.swaySpeed  = randRange(1.0, 2.4);
    this.swayPhase  = randRange(0, Math.PI * 2);

    this.radius = (Math.hypot(this.sprite.width, this.sprite.height) / 2) * 0.42;
  }

  update(dt: number) {
    this.rotation   += this.rotSpeed * (dt / 1);
    this.swayPhase  += this.swaySpeed * (dt / 60);
    this.x           = this.baseX + Math.sin(this.swayPhase) * this.swayAmp;
  }
}
