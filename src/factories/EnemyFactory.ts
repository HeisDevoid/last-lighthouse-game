import { Brute } from '../entities/Brute';
import type { Enemy } from '../entities/Enemy';
import { OilBarrel } from '../entities/OilBarrel';
import { Runner } from '../entities/Runner';
import { Siren } from '../entities/Siren';
import { Wisp } from '../entities/Wisp';
import type { EnemyType } from '../types';

type EnemyConstructor = new (x: number, y: number) => Enemy;

/** A new enemy type is one new line here. */
const ENEMIES: Record<EnemyType, EnemyConstructor> = {
  wisp: Wisp,
  runner: Runner,
  brute: Brute,
  siren: Siren,
  barrel: OilBarrel,
};

export function createEnemy(type: EnemyType, x: number, y: number): Enemy {
  return new ENEMIES[type](x, y);
}
