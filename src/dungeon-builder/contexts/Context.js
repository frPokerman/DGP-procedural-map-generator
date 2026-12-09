import { DIRECTIONS } from '../DirectionsEnum.js';

/**
 * A context that represents a position and direction in the grid.
 */
export class Context
{
    /**
     * Creates a new context.
     * @param {number} x The x-coordinate of the context's position
     * @param {number} y The y-coordinate of the context's position
     * @param {DIRECTIONS} dir The direction of the context
     */
    constructor(x, y, dir = DIRECTIONS.DEFAULT)
    {
        /**
         * The x-coordinate of the context's position
         * @type {number}
         */
        this.x = x;
        
        /**
         * The y-coordinate of the context's position
         * @type {number}
         */
        this.y = y;
        
        /**
         * The direction of the context
         * @type {DIRECTIONS}
         */
        this.dir = dir;
    }
}