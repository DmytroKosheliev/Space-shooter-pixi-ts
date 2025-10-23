import * as PIXI from 'pixi.js';
import { Bullet } from './Bullet';
import { MAX_SHOTS } from '@/core/config';

export class BulletManager extends PIXI.Container {
  public bullets: Bullet[] = [];
  private shotsLeft = MAX_SHOTS;

  getShotsLeft() { return this.shotsLeft; }
  getMaxShots() { return MAX_SHOTS; }
  reset() { this.clearAll(); this.shotsLeft = MAX_SHOTS; }

  tryShoot(from: PIXI.Point): boolean {
    if (this.shotsLeft <= 0) return false;
    const b = new Bullet(from.x, from.y);
    this.bullets.push(b); this.addChild(b);
    this.shotsLeft--;
    return true;
  }

  update(dt: number) {
    const toRemove: Bullet[] = [];
    for (const b of this.bullets) { b.update(dt); if (b.offscreen) toRemove.push(b); }
    if (toRemove.length) this.removeMany(toRemove);
  }

  removeOne(b: Bullet) {
    const i = this.bullets.indexOf(b);
    if (i !== -1) this.bullets.splice(i, 1);
    b.destroy({ children: true });
  }
  removeMany(list: Bullet[]) { for (const b of list) this.removeOne(b); }
  clearAll() { this.removeMany([...this.bullets]); }
}
