import * as PIXI from 'pixi.js';
import {
  BOSS_HP_MAX, BOSS_SPEED, BOSS_SHOT_INTERVAL,
  BOSS_MOVE_DURATION, BOSS_STAY_DURATION, BOSS_X_MIN, BOSS_X_MAX
} from '@/core/config';

export class Boss extends PIXI.Container {
  private sprite: PIXI.Sprite;
  private hpBarBack: PIXI.Graphics;
  private hpBarFill: PIXI.Graphics;

  private phase: 'stay' | 'move' = 'stay';
  private phaseTimer = BOSS_STAY_DURATION;
  private dir: -1 | 1 = Math.random() < 0.5 ? -1 : 1;
  private shootTimer = 0;

  public hp = BOSS_HP_MAX;

  constructor(tex: PIXI.Texture) {
    super();
    this.sprite = new PIXI.Sprite(tex);
    this.sprite.anchor.set(0.5);
    const targetH = 150;
    const k = targetH / this.sprite.height;
    this.sprite.scale.set(k);
    this.addChild(this.sprite);

    this.position.set(1280 / 2, 130);

    // HP 
    const barW = 220, barH = 14, hpY = -this.sprite.height / 2 - 18;
    this.hpBarBack = new PIXI.Graphics()
      .roundRect(-barW/2, -barH/2, barW, barH, 7).fill(0x222222).stroke({ color: 0xffffff, width: 2 });
    this.hpBarFill = new PIXI.Graphics()
      .roundRect(-barW/2 + 2, -barH/2 + 2, barW - 4, barH - 4, 5).fill(0xff3355);
    this.hpBarBack.position.set(0, hpY);
    this.hpBarFill.position.set(0, hpY);
    this.addChild(this.hpBarBack, this.hpBarFill);
    this.updateHpBar();
  }

  private updateHpBar() {
    const innerW = 220 - 4, innerH = 14 - 4, ratio = this.hp / BOSS_HP_MAX;
    this.hpBarFill.clear();
    this.hpBarFill.roundRect(-innerW/2, -innerH/2, innerW * ratio, innerH, 5).fill(0xff3355);
  }

  takeHit(): boolean { this.hp = Math.max(0, this.hp - 1); this.updateHpBar(); return this.hp === 0; }

  update(dt: number) {
    const dtSec = dt / 60;
    this.phaseTimer -= dtSec;

    if (this.phase === 'stay') {
      if (this.phaseTimer <= 0) {
        this.phase = 'move'; this.phaseTimer = BOSS_MOVE_DURATION;
        if (this.x <= BOSS_X_MIN) this.dir = 1;
        else if (this.x >= BOSS_X_MAX) this.dir = -1;
        else if (Math.random() < 0.5) this.dir = (this.dir === 1 ? -1 : 1);
      }
    } else {
      this.x += this.dir * BOSS_SPEED * dtSec;
      if (this.x <= BOSS_X_MIN) { this.x = BOSS_X_MIN; this.dir = 1;  this.phase = 'stay'; this.phaseTimer = BOSS_STAY_DURATION; }
      else if (this.x >= BOSS_X_MAX) { this.x = BOSS_X_MAX; this.dir = -1; this.phase = 'stay'; this.phaseTimer = BOSS_STAY_DURATION; }
      else if (this.phaseTimer <= 0) { this.phase = 'stay'; this.phaseTimer = BOSS_STAY_DURATION; }
    }

    this.shootTimer += dtSec;
  }

  shouldShoot(): boolean {
    if (this.shootTimer >= BOSS_SHOT_INTERVAL) { this.shootTimer = 0; return true; }
    return false;
  }

  getMuzzle(): PIXI.Point { return new PIXI.Point(this.x, this.y + this.sprite.height * 0.45); }
}
