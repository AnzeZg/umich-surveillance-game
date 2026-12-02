/**
 * dorm.js — inside the Residence Hall (design doc §3).
 *
 *   top left:   your dorm room (bed, desk with LAPTOP, dresser)
 *   top right:  hallway with your neighbors' doors
 *   bottom:     the lobby: FRONT DESK (package pickup) and the KEY-CARD DOOR
 *               to the residential wing. You enter/leave on the doormat.
 *
 * HOW TO EDIT: same idea as diag.js. `ground` is one character per 16x16 tile.
 * Object positions are in tiles; sprites are placed by their bottom-center
 * point (where they touch the floor). `solid: [w, h]` is the size in pixels
 * of the blocking box at the sprite's feet.
 */

export const DORM = {
  id: 'dorm',
  name: 'Residence Hall',
  outdoor: false,
  wifi: 'dorm',

  theme: {
    top: '#4a4054', topEdge: '#6b5f78',
    wall: '#e0cfa8', wallDark: '#cdb98e', wallLight: '#efe2c4', trim: '#f4ecd8',
    base: '#7a5638', baseLight: '#9a7048',
    wood: '#b88456', woodDark: '#9a6a43', woodLight: '#cf9a6a',
    carpet: '#7a4a5a', carpetDark: '#6a3d4c',
    stone: '#cfc6b4', stoneDark: '#b3a991', stoneLight: '#e3dccd',
    matFloor: 'stone',
  },

  legend: {
    'W': { ground: 'wallTop', solid: true },
    'w': { ground: 'wallFace', solid: true },
    '.': { ground: 'wood' },
    'c': { ground: 'carpet' },
    '_': { ground: 'stone' },
    'd': { ground: 'wood' },
    'm': { ground: 'mat' },
  },

  ground: [
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
    'WwwwwwwwwwwwwwWwwwwwwwwwwwwwwW',
    'WwwwwwwwwwwwwwWwwwwwwwwwwwwwwW',
    'W.............WccccccccccccccW',
    'W.............WccccccccccccccW',
    'W.............WccccccccccccccW',
    'W..............ccccccccccccccW',
    'W..............ccccccccccccccW',
    'W.............WccccccccccccccW',
    'WWWWWWWWWWWWWWWWWWWWWddWWWWWWW',
    'WwwwwwwwwwwwwwwwwwwwwddwwwwwwW',
    'WwwwwwwwwwwwwwwwwwwwwddwwwwwwW',
    'W____________________________W',
    'W____________________________W',
    'W____________________________W',
    'W____________________________W',
    'W____________________________W',
    'W____________________________W',
    'WWWWWWWWWWWWWWmmWWWWWWWWWWWWWW',
  ],

  spawns: {
    entrance: { x: 15, y: 17.3, facing: 'up' },
    room: { x: 4.5, y: 8, facing: 'down' },
    lobby: { x: 8, y: 15.8, facing: 'up' },
  },

  objects: [
    { kind: 'decor', key: 'wall_window', x: 4, y: 2.85 },
    { kind: 'decor', key: 'poster', x: 10, y: 2.6 },
    { kind: 'rug', x: 3.5, y: 6, w: 7, h: 2, color: '#4f7fbf', border: '#ffcb05' },
    { kind: 'sprite', key: 'bed', x: 2, y: 6, solid: [30, 38] },
    { kind: 'interact', action: 'bed', x: 2.2, y: 6.6, radius: 24 },
    { kind: 'sprite', key: 'desk', x: 7.5, y: 5, solid: [44, 18] },
    { kind: 'sprite', key: 'chair', x: 7.5, y: 6.2, solid: [10, 4] },
    { kind: 'sprite', key: 'dresser', x: 11.5, y: 5, solid: [26, 16] },
    { kind: 'interact', action: 'laptop', x: 7.5, y: 6.3, radius: 24,
      apps: ['canvas', 'wolverine-access', 'um-gpt'],
      marker: ['canvas', 'wolverine-access'], markerY: 2.6 },

    { kind: 'decor', key: 'room_door', x: 17.5, y: 3 },
    { kind: 'decor', key: 'bulletin', x: 19.5, y: 2.7 },
    { kind: 'decor', key: 'room_door', x: 21.5, y: 3 },
    { kind: 'decor', key: 'room_door', x: 25.5, y: 3 },
    { kind: 'sprite', key: 'plant', x: 28, y: 4.6, solid: [8, 4] },

    { kind: 'gate', id: 'dormDoor', x: 21, y: 9, w: 2, h: 3, closed: 'door_closed', open: 'door_open',
      reader: { x: 23.6, y: 10.8 }, blocked: 'keycard' },
    { kind: 'interact', action: 'keycard', gate: 'dormDoor', x: 22, y: 12.45, radius: 20,
      marker: ['dorm-keycard'], markerY: 8.8 },
    { kind: 'interact', action: 'keycard', gate: 'dormDoor', x: 22, y: 8.9, radius: 20 },

    { kind: 'sprite', key: 'mailboxes', x: 9, y: 12.2 },
    { kind: 'person', look: 'staffDorm', x: 6, y: 12.5 },
    { kind: 'sprite', key: 'front_desk', x: 6.5, y: 13.9, solid: [112, 16] },
    { kind: 'sprite', key: 'package_shelf', x: 2.25, y: 13.85, solid: [40, 14] },
    { kind: 'sprite', key: 'plant', x: 10.6, y: 13.9, solid: [16, 30] },
    { kind: 'interact', action: 'package', x: 6.5, y: 14.6, radius: 22, staff: { x: 6, y: 12.5 },
      marker: ['package-pickup'], markerY: 10.9 },

    { kind: 'decor', key: 'wall_window', x: 12.5, y: 11.8 },
    { kind: 'decor', key: 'bulletin', x: 18, y: 11.75 },
    { kind: 'rug', x: 24, y: 14, w: 4, h: 2, color: '#a65a43', border: '#e8dcc0' },
    { kind: 'sprite', key: 'couch', x: 26, y: 13.6, solid: [40, 14] },
    { kind: 'sprite', key: 'plant', x: 28.4, y: 13.5, solid: [8, 4] },
    { kind: 'rug', x: 13, y: 15.5, w: 4, h: 2.5, color: '#33405e', border: '#ffcb05' },

    { kind: 'exit', x: 14, y: 18, w: 2, h: 1, to: 'diag', spawn: 'door:dorm' },
  ],

  npcs: [
    { look: 2, route: [[16, 6.2], [26.5, 6.2]], speed: 26 },
  ],
};
