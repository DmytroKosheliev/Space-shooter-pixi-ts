import * as PIXI from 'pixi.js';
import { Asteroid } from './Asteroid';
import { randRange, distance } from '@/core/math';
import {
  ASTEROID_MIN_SCALE, ASTEROID_MAX_SCALE, ASTEROID_PADDING, PLAYER_SAFE_RADIUS,
  GAME_WIDTH, GAME_HEIGHT
} from '@/core/config';

export class AsteroidManager extends PIXI.Container {
  public asteroids: Asteroid[] = [];
  constructor(private tex: PIXI.Texture, private playerSpawn: PIXI.Point) { super(); }

  generate(count: number) {
    this.removeChildren();
    this.asteroids = [];
    const attempts = 60;

    for (let i = 0; i < count; i++) {
      let placed = false;
      for (let at = 0; at < attempts && !placed; at++) {
        const sc = randRange(ASTEROID_MIN_SCALE, ASTEROID_MAX_SCALE);
        const x = randRange(70, GAME_WIDTH - 70);
        const y = randRange(80, GAME_HEIGHT * 0.55);

        if (distance(x, y, this.playerSpawn.x, this.playerSpawn.y) < PLAYER_SAFE_RADIUS) continue;

        let overlap = false;
        for (const other of this.asteroids) {
          const minDist = other.radius + 35 + ASTEROID_PADDING;
          if (Math.hypot(x - other.x, y - other.y) < minDist) { overlap = true; break; }
        }
        if (overlap) continue;

        const a = new Asteroid(this.tex, x, y, sc);
        this.asteroids.push(a);
        this.addChild(a);
        placed = true;
      }
      if (!placed) {
        const fb = new Asteroid(this.tex, randRange(70, GAME_WIDTH - 70), randRange(80, GAME_HEIGHT * 0.55), randRange(0.25, 0.45));
        this.asteroids.push(fb);
        this.addChild(fb);
      }
    }
  }

  update(dt: number) { for (const a of this.asteroids) a.update(dt); }
  removeAsteroid(a: Asteroid) {
    const i = this.asteroids.indexOf(a);
    if (i !== -1) this.asteroids.splice(i, 1);
    a.destroy({ children: true });
  }
}
