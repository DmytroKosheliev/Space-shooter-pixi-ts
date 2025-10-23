import * as PIXI from 'pixi.js';

export type LoadedAssets = {
  bg: PIXI.Texture;
  ship: PIXI.Texture;
  asteroid: PIXI.Texture;
  boss: PIXI.Texture;
};

export const Assets = {
  async loadAll(): Promise<LoadedAssets> {
    const [bg, ship, asteroid, boss] = await Promise.all([
      PIXI.Assets.load('/assets/bg.png'),
      PIXI.Assets.load('/assets/ship.png'),
      PIXI.Assets.load('/assets/asteroid.png'),
      PIXI.Assets.load('/assets/boss.png'),
    ]);
    return { bg, ship, asteroid, boss };
  }
};
