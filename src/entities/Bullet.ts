import * as PIXI from 'pixi.js';
import { BULLET_SPEED, BULLET_RADIUS } from '@/core/config';

export class Bullet extends PIXI.Container {
  public vy = -BULLET_SPEED;
  public radius = BULLET_RADIUS;
  constructor(x: number, y: number) {
    super();
    const g = new PIXI.Graphics();
    g.circle(0, 0, BULLET_RADIUS).fill(0xfff07a).stroke({ color: 0xffc400, width: 1 });
    this.addChild(g);
    this.position.set(x, y);
  }
  update(dt: number) { this.y += this.vy * (dt / 60); }
  get offscreen(): boolean { return this.y + this.radius < 0; }
}
