import * as PIXI from 'pixi.js';
import { EnemyBullet } from './EnemyBullet';

export class EnemyBulletManager extends PIXI.Container {
  public bullets: EnemyBullet[] = [];
  spawn(x: number, y: number) {
    const b = new EnemyBullet(x, y);
    this.bullets.push(b);
    this.addChild(b);
  }
  update(dt: number) {
    const rm: EnemyBullet[] = [];
    for (const b of this.bullets) { b.update(dt); if (b.offscreen) rm.push(b); }
    for (const b of rm) this.removeOne(b);
  }
  removeOne(b: EnemyBullet) {
    const i = this.bullets.indexOf(b);
    if (i !== -1) this.bullets.splice(i, 1);
    b.destroy({ children: true });
  }
  clearAll() { [...this.bullets].forEach(b => this.removeOne(b)); }
}
