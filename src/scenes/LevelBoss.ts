import * as PIXI from 'pixi.js';
import { Scene } from './Scene';
import { Boss } from '@/entities/Boss';
import { BulletManager } from '@/entities/BulletManager';
import { EnemyBulletManager } from '@/entities/EnemyBulletManager';
import { EnemyBullet } from '@/entities/EnemyBullet';
import { Player } from '@/entities/Player';
import { Input } from '@/core/input';
import { Hud } from '@/ui/Hud';
import { circleHit } from '@/core/math';
import {
  BULLET_RADIUS, EBULLET_RADIUS, ROUND_SECONDS
} from '@/core/config';

export class LevelBoss extends Scene {
  constructor(
    private app: PIXI.Application,
    private assets: { ship: PIXI.Texture; boss: PIXI.Texture; },
    private shared: { input: Input; hud: Hud; onWin: () => void; onLose: () => void; playerSpawn: PIXI.Point; }
  ) { super(); }

  private player!: Player;
  private boss!: Boss;
  private pBullets!: BulletManager;
  private eBullets!: EnemyBulletManager;

  private timeLeft = ROUND_SECONDS;
  private acc = 0;

  async init() {
    this.player = new Player(this.shared.playerSpawn.x, this.shared.playerSpawn.y, this.assets.ship);
    this.boss = new Boss(this.assets.boss);
    this.pBullets = new BulletManager();
    this.eBullets = new EnemyBulletManager();

    this.app.stage.addChild(this.player, this.boss, this.pBullets, this.eBullets);
    this.shared.hud.setBullets(this.pBullets.getShotsLeft(), this.pBullets.getMaxShots());
    this.shared.hud.setTimer(this.timeLeft);
  }

  update(dt: number): void {
    const input = this.shared.input;
    this.player.update(dt, input);
    this.pBullets.update(dt);
    this.eBullets.update(dt);
    this.boss.update(dt);

    // таймер
    this.acc += dt / 60;
    if (this.acc >= 1) { const step = Math.floor(this.acc); this.acc -= step; this.timeLeft -= step; this.shared.hud.setTimer(this.timeLeft); }

    // выстрел игрока
    if (input.consumeFireClick()) {
      this.pBullets.tryShoot(this.player.getMuzzle());
      this.shared.hud.setBullets(this.pBullets.getShotsLeft(), this.pBullets.getMaxShots());
    }

    // выстрел босса
    if (this.boss.shouldShoot()) {
      const m = this.boss.getMuzzle();
      this.eBullets.spawn(m.x, m.y);
    }

    // пуля игрока ↔ пуля босса
    const rmPB: any[] = []; const rmEB: EnemyBullet[] = [];
    for (const pb of this.pBullets.bullets) {
      for (const eb of this.eBullets.bullets) {
        if (circleHit(pb.x, pb.y, BULLET_RADIUS, eb.x, eb.y, EBULLET_RADIUS)) { rmPB.push(pb); rmEB.push(eb); break; }
      }
    }
    if (rmPB.length) this.pBullets.removeMany([...new Set(rmPB)]);
    if (rmEB.length) for (const e of new Set(rmEB)) this.eBullets.removeOne(e);

    // пуля босса ↔ игрок
    for (const eb of this.eBullets.bullets) {
      if (circleHit(eb.x, eb.y, EBULLET_RADIUS, this.player.x, this.player.y, this.player.sprite.width * 0.25))
        this.shared.onLose();
    }

    // пуля игрока ↔ босс
    const hits: any[] = [];
    const bossR = Math.max(this.boss.width, this.boss.height) * 0.25;
    for (const pb of this.pBullets.bullets) if (circleHit(pb.x, pb.y, BULLET_RADIUS, this.boss.x, this.boss.y, bossR)) hits.push(pb);
    if (hits.length) {
      this.pBullets.removeMany([...new Set(hits)]);
      if (this.boss.takeHit()) this.shared.onWin();
    }

    // поражения
    if (this.timeLeft <= 0 && this.boss.hp > 0) this.shared.onLose();
    if (this.pBullets.getShotsLeft() === 0 && this.pBullets.bullets.length === 0 && this.boss.hp > 0)
      this.shared.onLose();
  }

  destroy(): void {
    this.player.destroy({ children: true });
    this.boss.destroy({ children: true });
    this.pBullets.destroy({ children: true });
    this.eBullets.destroy({ children: true });
  }
}
