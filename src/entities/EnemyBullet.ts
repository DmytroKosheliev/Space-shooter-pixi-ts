import * as PIXI from 'pixi.js';
import { EBULLET_SPEED, EBULLET_RADIUS, GAME_HEIGHT } from '@/core/config';

export class EnemyBullet extends PIXI.Container {
  public vy = EBULLET_SPEED;
  public radius = EBULLET_RADIUS;
  constructor(x: number, y: number) {
    super();
    const g = new PIXI.Graphics();
    g.circle(0, 0, EBULLET_RADIUS).fill(0x7ad3ff).stroke({ color: 0x2ea6ff, width: 1 });
    this.addChild(g);
    this.position.set(x, y);
  }
  update(dt: number) { this.y += this.vy * (dt / 60); }
  get offscreen(): boolean { return this.y - this.radius > GAME_HEIGHT; }
}
