/**
 * diag.js — the outdoor campus map, built around the Diag.
 *
 * HOW TO EDIT
 *   `ground` is the map, one character per 16x16 tile (60 x 40 tiles).
 *   `legend` says what each character means. Things like trees ('T') are
 *   placed on the tile where they appear. Buildings, cameras, the block M and
 *   other bigger objects are listed in `objects` (positions are in TILES).
 *   Layout is stylized, not geographically accurate (see design doc §3).
 *
 * OBJECTS
 *   camera       mount 'pole' | 'wall', angle (degrees, 0 = right, 90 = down),
 *                range (pixels), spread (cone width in degrees). Camera
 *                positions are FICTIONAL: U-M does not publish them.
 *   enforcement  the parking enforcement car; `route` is the path it drives
 *                (tiles) about every 30 seconds.
 *   interact     a spot to press E at; `action` is defined in systems/interactions.js.
 */

export const DIAG = {
  id: 'diag',
  name: 'The Diag',
  outdoor: true,

  legend: {
    '.': { ground: 'grass' },
    ',': { ground: 'path' },
    'o': { ground: 'plaza' },
    's': { ground: 'sidewalk' },
    '#': { ground: 'road', solid: true },
    '-': { ground: 'roadLine', solid: true },
    '=': { ground: 'parking' },
    '|': { ground: 'stall' },
    'T': { ground: 'grass', object: 'tree' },
    'h': { ground: 'grass', object: 'bush' },
    'b': { ground: 'path', object: 'bench' },
    'L': { ground: 'grass', object: 'lamp' },
  },

  ground: [
    '............................................................',
    '............................................................',
    '........................................T...................',
    '............................................................',
    '..................T.........................................',
    '...............T........................T...................',
    '...................T.......................T................',
    '.....................T...................T..................',
    '...............T............................................',
    '.........................h...,,....h....T...................',
    '....h..,,...h.........L......,,.......L.........h..,,...h...',
    '..,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,..',
    '..,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,..',
    '................,,,,,........,,........,,,,,................',
    '....T..T........,,..,,,......,,......,,,..,,................',
    '................,,....,,,....oo....,,,....,,.........T......',
    '...........T....,,......,,,oooooo,,,......,,......T.........',
    '.....T...T......,,......b.,oooooo,.b......,,.T......T.......',
    '................,,,,,,,,,,oooooooo,,,,,,,,,,....T...........',
    '..T.............,,,,,,,,,,oooooooo,,,,,,,,,,............T...',
    '..............T.,,......b,,oooooo,,b......,,................',
    '......T.........,,.....,,,.oooooo.,,,.....,,................',
    '................,,...,,,.....oo.....,,,...,,.T....T.........',
    '..T.....T....T..,,.,,,...T...,,.......,,,.,,.............T..',
    '...............L,,,,.........,,.........,,,,L...............',
    '..,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,..',
    '..,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,..',
    '................,,........................,,................',
    '................,,.T..T.....T.............,,................',
    '................,,............|=|=|=|=|=|.,,................',
    '................,,............|=|=|=|=|=|.,,................',
    '................,,............===========.,,................',
    '................,,............===========.,,................',
    '................,,............===========.,,................',
    '................,,............===========.,,................',
    '....h..,,...h...,,..,,,,,,,...===========.,,....h..,,...h...',
    'ssssssssssssssss,,ssssssssssssssss===sssss,,ssssssssssssssss',
    '############################################################',
    '------------------------------------------------------------',
    '############################################################',
  ],

  spawns: {
    start: { x: 8, y: 11.6, facing: 'down' },
    busStop: { x: 25.5, y: 36.6, facing: 'left' },
  },

  objects: [
    { kind: 'building', id: 'dorm',      x: 2,  y: 2,  w: 12, h: 8, style: 'brick', interior: 'dorm' },
    { kind: 'building', id: 'library',   x: 23, y: 1,  w: 14, h: 8, style: 'library', interior: 'library' },
    { kind: 'building', id: 'classroom', x: 46, y: 2,  w: 12, h: 8, style: 'limestone', interior: 'classroom' },
    { kind: 'building', id: 'dining',    x: 2,  y: 28, w: 12, h: 7, style: 'brick', interior: 'dining' },
    { kind: 'building', id: 'rec',       x: 46, y: 28, w: 12, h: 7, style: 'modern', interior: 'rec' },

    { kind: 'sprite', key: 'kiosk', x: 21, y: 18.0, solid: [8, 4] },
    { kind: 'interact', action: 'kiosk', x: 21, y: 18.6, radius: 20, marker: ['privacy-office'], markerY: 15.2 },

    { kind: 'blockM', x: 30, y: 18.6 },

    { kind: 'busStop', x: 23, y: 35.9 },
    { kind: 'interact', action: 'bus', x: 23, y: 36.4, radius: 24, marker: ['bus-decoy'], markerY: 33.4 },

    { kind: 'enforcement', marker: ['license-plate-reader'], markerAt: [35.5, 28.4],
      route: [[62, 37.5], [34.9, 37.5], [34.9, 34.3], [31.2, 34.3], [31.2, 32.6], [39.8, 32.6], [39.8, 34.3],
              [36.4, 34.3], [36.4, 37.5], [-2, 37.5]] },

    { kind: 'car', sprite: 'car_red',   x: 31.5, y: 30.8 },
    { kind: 'car', sprite: 'car_cream', x: 35.5, y: 30.8 },
    { kind: 'car', sprite: 'car_blue',  x: 39.5, y: 30.8 },

    { kind: 'camera', id: 'cam-library', mount: 'pole', x: 33,   y: 10.4, angle: 120, range: 70, spread: 60 },
    { kind: 'camera', id: 'cam-diag',    mount: 'pole', x: 37.5, y: 16.2, angle: 165, range: 72, spread: 50 },
    { kind: 'camera', id: 'cam-dorm',    mount: 'wall', x: 14,   y: 9.6,  angle: 40,  range: 60, spread: 55 },
    { kind: 'camera', id: 'cam-parking', mount: 'pole', x: 29,   y: 28.6, angle: 20,  range: 80, spread: 50 },
  ],

  npcs: [
    { look: 0, route: [[3, 12], [27, 12]], speed: 32 },
    { look: 1, route: [[42.5, 13], [42.5, 34]], speed: 28 },
    { look: 2, route: [[19, 13.5], [26, 17], [34, 21], [40, 24.5]], speed: 30 },
    { look: 3, route: [[56, 26], [33, 26]], speed: 34 },
  ],

  /** Home tiles of the squirrels; each wanders on the grass nearby. */
  squirrels: [[6, 16], [11, 20], [25, 14], [21, 21], [40, 21], [47, 13], [52, 19], [20, 30], [39, 7]],
};
