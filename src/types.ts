export type EnemyType = 'wisp' | 'runner' | 'brute' | 'siren' | 'barrel';

export enum GameState {
  Menu,
  Playing,
  Paused,
  BetweenWaves,
  GameOver,
}
