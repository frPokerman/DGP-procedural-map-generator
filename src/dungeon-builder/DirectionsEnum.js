/**
 * Enum for directions.
 * @readonly
 * @enum
 */
export const DIRECTIONS = {
    TOP     : 0,
    RIGHT   : 1,
    BOTTOM  : 2,
    LEFT    : 3,

    /** The default direction when none is specified. */
    DEFAULT : 1,

    /**
     * May only be used in specific functions.
     * Chooses a relevant direction from the current context.
     */
    AUTO    : null,

    /**
     * Returns direction opposed to a specified direction.
     * @param {?number} dir The direction to revert
     * @returns {?number}
     */
    invert: (dir) => (dir + 2) % 4
};