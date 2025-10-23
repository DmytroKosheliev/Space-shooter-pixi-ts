import * as PIXI from 'pixi.js';
import { GAME_WIDTH } from '@/core/config';
import { fmtTime } from '@/core/math';

export class Hud extends PIXI.Container {
  private bullets: PIXI.Text;
  private timer: PIXI.Text;

  constructor() {
    super();
    const style = new PIXI.TextStyle({ fill: '#ff007a', fontSize: 24, fontWeight: '900' });

    this.bullets = new PIXI.Text({ text: 'bullets: 0 / 0', style });
    this.bullets.position.set(14, 10);
    this.addChild(this.bullets);

    this.timer = new PIXI.Text({ text: '1:00', style });
    this.timer.anchor.set(1, 0);
    this.timer.position.set(GAME_WIDTH - 14, 10);
    this.addChild(this.timer);
  }

  setBullets(left: number, max: number) { this.bullets.text = `bullets: ${left} / ${max}`; }
  setTimer(sec: number) { this.timer.text = fmtTime(sec); }
}
