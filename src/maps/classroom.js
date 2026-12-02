/**
 * classroom.js — inside the Classroom Building (inspired by Mason / Angell Hall).
 *
 *   top:    the lecture room: projector screen, lectern, professor, rows of
 *           student desks, and YOUR SEAT with a laptop (Canvas, MiVideo,
 *           Qualtrics → data point 10, lecture video & class survey)
 *   bottom: the hallway with lockers. You enter/leave on the doormat.
 *
 * HOW TO EDIT: see the notes at the top of dorm.js. The desks are generated
 * from the small DESK_ROWS table below, so it's easy to move students around.
 */

/** x positions (tiles) of the 8 desks in each row: 4 left, an aisle, 4 right. */
const DESK_X = [4, 6.5, 9, 11.5, 18.5, 21, 23.5, 26];

/**
 * Desk rows, front to back. One letter per desk: 0-3 = a student (NPC look),
 * '.' = empty chair, 'P' = the player's seat with the laptop.
 */
const DESK_ROWS = [
  { y: 6.6, seats: '0.1.2.30' },
  { y: 8.6, seats: '.321P0.2' },
  { y: 10.6, seats: '1..3.10.' },
];

const PROF = { x: 12.7, y: 5.1 };

function deskObjects() {
  const objs = [];
  for (const row of DESK_ROWS) {
    [...row.seats].forEach((seat, i) => {
      const x = DESK_X[i];
      const seatY = row.y + 0.95;
      if (seat === 'P') {
        objs.push({ kind: 'sprite', key: 'student_desk_laptop', x, y: row.y, solid: [30, 6] });
        objs.push({ kind: 'interact', action: 'laptop', labelKey: 'seat', x, y: seatY, radius: 20,
          apps: ['canvas', 'mivideo', 'qualtrics'], staff: PROF,
          marker: ['lecture-video-survey'], markerY: row.y - 1.6 });
        return;
      }
      objs.push({ kind: 'sprite', key: 'student_desk', x, y: row.y, solid: [30, 6] });
      if (seat === '.') objs.push({ kind: 'sprite', key: 'chair', x, y: seatY, solid: [10, 4] });
      else objs.push({ kind: 'person', look: `npc${seat}`, facing: 'up', x, y: seatY });
    });
  }
  return objs;
}

export const CLASSROOM = {
  id: 'classroom',
  name: 'Classroom Building',
  outdoor: false,
  wifi: 'classroom',

  theme: {
    top: '#4a4448', topEdge: '#6a6266',
    wall: '#d9cdb4', wallDark: '#c4b79a', wallLight: '#e8dfcc', trim: '#f2ead8',
    base: '#5a4a3a', baseLight: '#76624c',
    carpet: '#4f5d7a', carpetDark: '#43506b',
    stone: '#cfc6b4', stoneDark: '#b3a991', stoneLight: '#e3dccd',
    matFloor: 'stone',
  },

  legend: {
    'W': { ground: 'wallTop', solid: true },
    'w': { ground: 'wallFace', solid: true },
    'c': { ground: 'carpet' },
    '_': { ground: 'stone' },
    'm': { ground: 'mat' },
  },

  ground: [
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
    'WwwwwwwwwwwwwwwwwwwwwwwwwwwwwW',
    'WwwwwwwwwwwwwwwwwwwwwwwwwwwwwW',
    'WccccccccccccccccccccccccccccW',
    'WccccccccccccccccccccccccccccW',
    'WccccccccccccccccccccccccccccW',
    'WccccccccccccccccccccccccccccW',
    'WccccccccccccccccccccccccccccW',
    'WccccccccccccccccccccccccccccW',
    'WccccccccccccccccccccccccccccW',
    'WccccccccccccccccccccccccccccW',
    'WccccccccccccccccccccccccccccW',
    'WWWWWWWWWWWWWW__WWWWWWWWWWWWWW',
    'Wwwwwwwwwwwwww__wwwwwwwwwwwwwW',
    'Wwwwwwwwwwwwww__wwwwwwwwwwwwwW',
    'W____________________________W',
    'W____________________________W',
    'W____________________________W',
    'WWWWWWWWWWWWWWmmWWWWWWWWWWWWWW',
  ],

  spawns: {
    entrance: { x: 15, y: 17.3, facing: 'up' },
    seat: { x: 17.2, y: 9.6, facing: 'right' },
  },

  objects: [
    { kind: 'decor', key: 'wall_window', x: 4, y: 2.85 },
    { kind: 'decor', key: 'projector_screen', x: 15, y: 2.85 },
    { kind: 'decor', key: 'wall_window', x: 26, y: 2.85 },
    { kind: 'sprite', key: 'lectern', x: 15, y: 5.0, solid: [16, 6] },
    { kind: 'person', look: 'staffProf', x: PROF.x, y: PROF.y },

    ...deskObjects(),

    { kind: 'sprite', key: 'lockers', x: 3, y: 15.7, solid: [48, 8] },
    { kind: 'decor', key: 'bulletin', x: 7, y: 14.75 },
    { kind: 'sprite', key: 'lockers', x: 10.5, y: 15.7, solid: [48, 8] },
    { kind: 'sprite', key: 'lockers', x: 19.5, y: 15.7, solid: [48, 8] },
    { kind: 'decor', key: 'bulletin', x: 23, y: 14.75 },
    { kind: 'sprite', key: 'lockers', x: 26.5, y: 15.7, solid: [48, 8] },

    { kind: 'exit', x: 14, y: 18, w: 2, h: 1, to: 'diag', spawn: 'door:classroom' },
  ],

  npcs: [
    { look: 3, route: [[2, 16.7], [27, 16.7]], speed: 30 },
  ],
};
