import * as PIXI from 'pixi.js';
import { Assets } from '@/core/assets';
import { GAME_WIDTH, GAME_HEIGHT, GameState, Level } from '@/core/config';
import { Background } from '@/view/Background';
import { Hud } from '@/ui/Hud';
import { Overlay } from '@/ui/Overlay';
import { BottomButton } from '@/ui/BottomButton';
import { Input } from '@/core/input';
import { LevelAsteroids } from '@/scenes/LevelAsteroids';
import { LevelBoss } from '@/scenes/LevelBoss';
import { Scene } from '@/scenes/Scene';

(async () => {
  const app = new PIXI.Application();
  await app.init({ width: GAME_WIDTH, height: GAME_HEIGHT, background: '#000', antialias: true });
  document.body.appendChild(app.canvas);

  const textures = await Assets.loadAll();

  
app.stage.sortableChildren = true;

// слои
const background = new Background(textures.bg); 
background.zIndex = 0;

const uiLayer = new PIXI.Container(); 
uiLayer.zIndex = 1000;               

// UI
const hud = new Hud();       hud.zIndex = 10;
const overlay = new Overlay(); overlay.zIndex = 20;
const button = new BottomButton(); button.zIndex = 15;

const input = new Input();

// Добавляем в сцену
app.stage.addChild(background);
app.stage.addChild(uiLayer);
uiLayer.addChild(hud, overlay, button);


  let state: GameState = GameState.Idle;
  let level: Level = Level.Asteroids;
  let scene: Scene | null = null;

  const playerSpawn = new PIXI.Point(GAME_WIDTH / 2, GAME_HEIGHT - 120);

  const startLevel = async (lvl: Level) => {
    level = lvl;
    if (scene) { scene.destroy(); }
    if (level === Level.Asteroids) {
      scene = new LevelAsteroids(app, { ship: textures.ship, asteroid: textures.asteroid }, {
        input, hud, playerSpawn,
        onWin: () => startLevel(Level.Boss),
        onLose: () => endGame('YOU LOSE')
      });
    } else {
      scene = new LevelBoss(app, { ship: textures.ship, boss: textures.boss }, {
        input, hud, playerSpawn,
        onWin: () => endGame('YOU WIN'),
        onLose: () => endGame('YOU LOSE')
      });
    }
    await scene.init();
  };

  const startGame = async () => {
    if (state !== GameState.Idle) return;
    overlay.hide(); button.hide(); input.enabled = true;
    state = GameState.Running;
    await startLevel(Level.Asteroids);
  };

  const endGame = (text: string) => {
    state = GameState.Over; input.enabled = false;
    overlay.show(text); button.setText('START NEW GAME'); button.show();
  };

  const restart = () => {
    state = GameState.Idle; input.enabled = false;
    overlay.show('SPACE SHOOTER'); button.setText('START NEW GAME'); button.show();
    if (scene) { scene.destroy(); scene = null; }
  };

  // Начальное положение
  overlay.show('SPACE SHOOTER'); button.show();
  button.onClick = () => { if (state === GameState.Idle) startGame(); else if (state === GameState.Over) restart(); };
  addEventListener('keydown', (e) => { if (e.code === 'Enter') { if (state === GameState.Idle) startGame(); else if (state === GameState.Over) restart(); } });

  app.ticker.add((t) => {
    if (state === GameState.Running && scene) scene.update(t.deltaTime);
  });

  (window as any).__app = app;
})();
