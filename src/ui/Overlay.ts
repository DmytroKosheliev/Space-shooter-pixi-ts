import * as PIXI from 'pixi.js';
import { GAME_WIDTH, GAME_HEIGHT } from '@/core/config';

export class Overlay extends PIXI.Container {
  private title: PIXI.Text;
  constructor() {
    super();
    const bg = new PIXI.Graphics().rect(0, 0, GAME_WIDTH, GAME_HEIGHT).fill({ color: 0x000000, alpha: 0.6 });
    this.addChild(bg);

    this.title = new PIXI.Text({
      text: '',
      style: new PIXI.TextStyle({ fill: '#fff', fontSize: 64, fontWeight: '900' })
    });
    this.title.anchor.set(0.5);
    this.title.position.set(GAME_WIDTH/2, GAME_HEIGHT/2 - 60);
    this.addChild(this.title);
  }
  show(text: string) { this.visible = true; this.title.text = text; }
  hide() { this.visible = false; }
}
