export const DIRECTIONS = {
    TOP     : 0,
    RIGHT   : 1,
    BOTTOM  : 2,
    LEFT    : 3,
    DEFAULT : 1,
    AUTO    : null,
    // norm: (x) => x - Math.floor(x / 4) * 4,
    invert: (dir) => (dir + 2) % 4
};