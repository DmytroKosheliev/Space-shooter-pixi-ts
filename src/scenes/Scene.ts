export abstract class Scene {
  abstract init(): Promise<void> | void;
  abstract update(dt: number): void;
  abstract destroy(): void;
}
