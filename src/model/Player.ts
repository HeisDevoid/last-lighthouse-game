import { CENTER_X, CENTER_Y } from '../config';
import { Utils } from '../Utils';

export class Player {
  x = CENTER_X;
  y = CENTER_Y;
  readonly maxHp = 100;
  readonly maxOil = 100;
  beamAngle = -Math.PI / 2;
  focusing = false;
  flashCooldown = 0;
  private _hp = this.maxHp;
  private _oil = this.maxOil;

  get hp(): number {
    return this._hp;
  }

  get oil(): number {
    return this._oil;
  }

  /** The only way to change the oil level: it always stays within 0..maxOil. */
  changeOil(amount: number): void {
    this._oil = Utils.clamp(this._oil + amount, 0, this.maxOil);
  }

  /** The only way to change the health: it always stays within 0..maxHp. */
  changeHp(amount: number): void {
    this._hp = Utils.clamp(this._hp + amount, 0, this.maxHp);
  }
}
