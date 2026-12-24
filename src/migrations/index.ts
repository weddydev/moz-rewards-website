import * as migration_20261224_064853_first from './20261224_064853_first';

export const migrations = [
  {
    up: migration_20261224_064853_first.up,
    down: migration_20261224_064853_first.down,
    name: '20261224_064853_first'
  },
];
