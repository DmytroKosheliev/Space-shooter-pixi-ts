export class Input {
  private left = false;
  private right = false;
  private firePressed = false;
  private fireClicked = false;
  public enabled = false;

  constructor() {
    addEventListener('keydown', (e: KeyboardEvent) => {
      if (!this.enabled) return;
      if (e.code === 'ArrowLeft')  this.left = true;
      if (e.code === 'ArrowRight') this.right = true;
      if (e.code === 'Space') {
        if (!this.firePressed) this.fireClicked = true;
        this.firePressed = true;
      }
    });
    addEventListener('keyup', (e: KeyboardEvent) => {
      if (!this.enabled) return;
      if (e.code === 'ArrowLeft')  this.left = false;
      if (e.code === 'ArrowRight') this.right = false;
      if (e.code === 'Space')      this.firePressed = false;
    });
  }
  getDirX(): number { return !this.enabled ? 0 : (this.right ? 1 : 0) - (this.left ? 1 : 0); }
  consumeFireClick(): boolean { if (!this.enabled) return false; const was = this.fireClicked; this.fireClicked = false; return was; }
}
