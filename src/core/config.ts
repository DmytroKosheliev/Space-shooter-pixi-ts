//окно
export const GAME_WIDTH  = 1280;
export const GAME_HEIGHT = 720;

// скорость игрока
export const SPEED_PPS = 420;

// таймер раунда
export const ROUND_SECONDS = 60;

// астероиды
export const ASTEROID_COUNT      = 8;
export const ASTEROID_MIN_SCALE  = 0.10;
export const ASTEROID_MAX_SCALE  = 0.25;
export const ASTEROID_PADDING    = 28;
export const PLAYER_SAFE_RADIUS  = 180;

// пули игрока
export const BULLET_SPEED  = 900;
export const BULLET_RADIUS = 5;
export const MAX_SHOTS     = 10;

// пули босса
export const EBULLET_SPEED  = 500;
export const EBULLET_RADIUS = 5;

// босс
export const BOSS_SHOT_INTERVAL = 2.0;
export const BOSS_HP_MAX        = 4;
export const BOSS_SPEED         = 280;
export const BOSS_MOVE_DURATION = 1.0;
export const BOSS_STAY_DURATION = 1.0;
export const BOSS_X_MIN         = 80;
export const BOSS_X_MAX         = GAME_WIDTH - 80;

// уровни/состояния
export enum Level { Asteroids = 1, Boss = 2 }
export enum GameState { Idle, Running, Over }
