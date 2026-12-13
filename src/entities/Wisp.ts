import { Ghost } from './Ghost';

export class Wisp extends Ghost {
  damage = 8;
  scoreValue = 10;
  color = '#7fe3ff';

  constructor(x: number, y: number) {
    super(x, y, 13, 46, 1);
  }
}
