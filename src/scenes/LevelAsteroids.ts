import * as PIXI from 'pixi.js';
import { Scene } from './Scene';
import { AsteroidManager } from '@/entities/AsteroidManager';
import { BulletManager } from '@/entities/BulletManager';
import { Player } from '@/entities/Player';
import { Input } from '@/core/input';
import { Hud } from '@/ui/Hud';
import { circleHit } from '@/core/math';
import { BULLET_RADIUS, ASTEROID_COUNT, ROUND_SECONDS, GAME_WIDTH, GAME_HEIGHT } from '@/core/config';

export class LevelAsteroids extends Scene {
  constructor(
    private app: PIXI.Application,
    private assets: { ship: PIXI.Texture; asteroid: PIXI.Texture; },
    private shared: {
      input: Input; hud: Hud;
      onWin: () => void; onLose: () => void;
      playerSpawn: PIXI.Point;
    }
  ) { super(); }

  private player!: Player;
  private astMng!: AsteroidManager;
  private bullets!: BulletManager;

  private timeLeft = ROUND_SECONDS;
  private acc = 0;

  async init() {
    this.player = new Player(this.shared.playerSpawn.x, this.shared.playerSpawn.y, this.assets.ship);
    this.astMng = new AsteroidManager(this.assets.asteroid, this.shared.playerSpawn);
    this.bullets = new BulletManager();

    this.app.stage.addChild(this.player, this.astMng, this.bullets);
    this.astMng.generate(ASTEROID_COUNT);

    this.shared.hud.setBullets(this.bullets.getShotsLeft(), this.bullets.getMaxShots());
    this.shared.hud.setTimer(this.timeLeft);
  }

  update(dt: number): void {
    const input = this.shared.input;
    this.player.update(dt, input);
    this.bullets.update(dt);
    this.astMng.update(dt);

    // таймер
    this.acc += dt / 60;
    if (this.acc >= 1) { const step = Math.floor(this.acc); this.acc -= step; this.timeLeft -= step; this.shared.hud.setTimer(this.timeLeft); }

    // выстрел
    if (input.consumeFireClick()) {
      this.bullets.tryShoot(this.player.getMuzzle());
      this.shared.hud.setBullets(this.bullets.getShotsLeft(), this.bullets.getMaxShots());
    }

    // столкновения пули ↔ астероиды
    const rmB: any[] = []; const rmA: any[] = [];
    for (const b of this.bullets.bullets) {
      for (const a of this.astMng.asteroids) {
        if (circleHit(b.x, b.y, BULLET_RADIUS, a.x, a.y, a.radius)) { rmB.push(b); rmA.push(a); break; }
      }
    }
    if (rmB.length) this.bullets.removeMany([...new Set(rmB)]);
    if (rmA.length) for (const a of new Set(rmA)) this.astMng.removeAsteroid(a as any);

    // победа
    if (this.astMng.asteroids.length === 0) this.shared.onWin();

    // поражения
    if (this.timeLeft <= 0 && this.astMng.asteroids.length > 0) this.shared.onLose();
    if (this.bullets.getShotsLeft() === 0 && this.bullets.bullets.length === 0 && this.astMng.asteroids.length > 0)
      this.shared.onLose();
  }

  destroy(): void {
    this.player.destroy({ children: true });
    this.astMng.destroy({ children: true });
    this.bullets.destroy({ children: true });
  }
}
