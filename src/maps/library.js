/**
 * library.js — inside the Library (inspired by Shapiro Library).
 *
 *   left:   bookshelves (the stacks)
 *   right:  study tables
 *   bottom: the CHECKOUT DESK (data point 12 + the ⭐ "save my checkout
 *           history?" setting) and the MPRINT PRINTER (data point 13)
 *
 * HOW TO EDIT: see the notes at the top of dorm.js.
 */

const LIBRARIAN = { x: 5.5, y: 14.5 };

export const LIBRARY = {
  id: 'library',
  name: 'Library',
  outdoor: false,
  wifi: 'library',

  theme: {
    top: '#3f3a46', topEdge: '#5e5866',
    wall: '#c9b48e', wallDark: '#b39d76', wallLight: '#dccaa6', trim: '#efe3c8',
    base: '#5a3f2a', baseLight: '#76543a',
    wood: '#a8774c', woodDark: '#8a5f3a', woodLight: '#c08e5e',
    carpet: '#4f6b58', carpetDark: '#435c4b',
    matFloor: 'wood',
  },

  legend: {
    'W': { ground: 'wallTop', solid: true },
    'w': { ground: 'wallFace', solid: true },
    'c': { ground: 'carpet' },
    'p': { ground: 'wood' },
    'm': { ground: 'mat' },
  },

  ground: [
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
    'WwwwwwwwwwwwwwwwwwwwwwwwwwwwwW',
    'WwwwwwwwwwwwwwwwwwwwwwwwwwwwwW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WccccccccccccppppccccccccccccW',
    'WWWWWWWWWWWWWWmmWWWWWWWWWWWWWW',
  ],

  spawns: {
    entrance: { x: 15, y: 17.3, facing: 'up' },
  },

  objects: [
    { kind: 'decor', key: 'wall_window', x: 3.5, y: 2.85 },
    { kind: 'decor', key: 'wall_window', x: 8.5, y: 2.85 },
    { kind: 'decor', key: 'bulletin', x: 15, y: 2.7 },
    { kind: 'decor', key: 'wall_window', x: 21.5, y: 2.85 },
    { kind: 'decor', key: 'wall_window', x: 26.5, y: 2.85 },

    { kind: 'sprite', key: 'bookshelf', x: 3.5, y: 6.4, solid: [46, 12] },
    { kind: 'sprite', key: 'bookshelf', x: 8.5, y: 6.4, solid: [46, 12] },
    { kind: 'sprite', key: 'bookshelf', x: 3.5, y: 9.6, solid: [46, 12] },
    { kind: 'sprite', key: 'bookshelf', x: 8.5, y: 9.6, solid: [46, 12] },
    { kind: 'sprite', key: 'bookshelf', x: 3.5, y: 12.8, solid: [46, 12] },
    { kind: 'sprite', key: 'bookshelf', x: 8.5, y: 12.8, solid: [46, 12] },

    { kind: 'person', look: 'npc1', x: 19.8, y: 5.4 },
    { kind: 'sprite', key: 'study_table', x: 20.5, y: 6.4, solid: [46, 12] },
    { kind: 'sprite', key: 'study_table', x: 25.5, y: 6.4, solid: [46, 12] },
    { kind: 'person', look: 'npc3', x: 26.2, y: 8.8 },
    { kind: 'sprite', key: 'study_table', x: 20.5, y: 9.8, solid: [46, 12] },
    { kind: 'sprite', key: 'study_table', x: 25.5, y: 9.8, solid: [46, 12] },

    { kind: 'person', look: 'staffLib', x: LIBRARIAN.x, y: LIBRARIAN.y },
    { kind: 'sprite', key: 'library_desk', x: 6, y: 15.9, solid: [80, 14] },
    { kind: 'interact', action: 'checkout', x: 6, y: 16.7, radius: 22, staff: LIBRARIAN,
      marker: ['library-checkout'], markerY: 13.2 },
    { kind: 'sprite', key: 'book_cart', x: 11, y: 16.1, solid: [22, 6] },
    { kind: 'sprite', key: 'plant', x: 1.8, y: 16.2, solid: [8, 4] },

    { kind: 'sprite', key: 'mprint', x: 24, y: 15.6, solid: [28, 8] },
    { kind: 'interact', action: 'print', x: 24, y: 16.5, radius: 20, outX: 24, outY: 14.9,
      marker: ['mprint'], markerY: 13.0 },
    { kind: 'sprite', key: 'plant', x: 27.8, y: 16.2, solid: [8, 4] },

    { kind: 'exit', x: 14, y: 18, w: 2, h: 1, to: 'diag', spawn: 'door:library' },
  ],

  npcs: [
    { look: 0, route: [[18, 12.4], [27.5, 12.4]], speed: 22 },
    { look: 2, route: [[6, 7.8], [11.5, 7.8]], speed: 18 },
  ],
};
