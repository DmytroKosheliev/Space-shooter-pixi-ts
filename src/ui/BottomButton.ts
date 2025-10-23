import * as PIXI from 'pixi.js';
import { GAME_WIDTH } from '@/core/config';

export class BottomButton extends PIXI.Container {
  private bg: PIXI.Graphics;
  private labelTxt: PIXI.Text;   
  public onClick?: () => void;

  constructor() {
    super();
    const w = 300, h = 56;

    this.bg = new PIXI.Graphics()
      .roundRect(-w/2, -h/2, w, h, 18)
      .fill(0x0c0c0c)
      .stroke({ color: 0x00b2ff, width: 3 });
    this.addChild(this.bg);

    this.labelTxt = new PIXI.Text({
      text: 'START NEW GAME',
      style: new PIXI.TextStyle({ fill: '#00b2ff', fontSize: 22, fontWeight: '900' })
    });
    this.labelTxt.anchor.set(0.5);
    this.addChild(this.labelTxt);

    this.eventMode = 'static';
    this.cursor = 'pointer';
    this.on('pointertap', () => this.onClick?.());
    this.on('pointerover', () => { this.bg.tint = 0x202020; });
    this.on('pointerout',  () => { this.bg.tint = 0xffffff; });

    this.position.set(GAME_WIDTH / 2, 720 - 34); 
  }

  setText(t: string) { this.labelTxt.text = t; }  
  show() { this.visible = true; }
  hide() { this.visible = false; }
}
