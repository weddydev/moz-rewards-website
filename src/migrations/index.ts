import * as migration_20261224_064853_first from './20261224_064853_first';
import * as migration_20261224_083946_picture_tone from './20261224_083946_picture_tone';

export const migrations = [
  {
    up: migration_20261224_064853_first.up,
    down: migration_20261224_064853_first.down,
    name: '20261224_064853_first',
  },
  {
    up: migration_20261224_083946_picture_tone.up,
    down: migration_20261224_083946_picture_tone.down,
    name: '20261224_083946_picture_tone'
  },
];
