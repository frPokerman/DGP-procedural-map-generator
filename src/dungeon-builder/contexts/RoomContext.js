import { DIRECTIONS } from '../DirectionsEnum.js';
import { Context } from './Context.js';
import { OpeningContext } from './OpeningContext.js';

/**
 * A context that represents a positioned room in the grid, including its position, direction, and associated openings.
 * @extends Context
 */
export class RoomContext extends Context
{
    /**
     * Creates a new room context.
     * @param {BaseRoom} room The room associated with this context
     * @param {DIRECTIONS} dir The direction of the room context
     */
    constructor(room, dir = DIRECTIONS.DEFAULT)
    {
        super(0, 0, dir);

        /**
         * The room associated with this context.
         * @type {BaseRoom}
         */
        this.room = room;
        
        /**
         * Indicates whether the room context has been placed in the grid.
         * @type {boolean}
         */
        this.placed = false;

        /**
         * The openings associated with this room context, organized by direction.
         * @type {Object.<DIRECTIONS, OpeningContext[]>}
         */
        this.openings = {};
    }

    /**
     * Sets the position of the room context.
     * @param {number} x The absolute x-coordinate of the room context
     * @param {number} y The absolute y-coordinate of the room context
     * @returns {RoomContext} The room context instance for chaining
     */
    setPosition(x, y)
    {
        this.placed = true;
        this.x = x;
        this.y = y;

        return this;
    }

    /**
     * Gets the width of the context based on its direction.
     * @returns {number} The width of the context
     */
    get width()
    {
        return this.dir % 2 == 0 ? this.room.height : this.room.width;
    }

    /**
     * Gets the height of the context based on its direction.
     * @returns {number} The height of the context
     */
    get height()
    {
        return this.dir % 2 == 0 ? this.room.width : this.room.height;
    }

    /**
     * Gets the openings of a specific side of the room context.
     * @param {DIRECTIONS} side The side of the room to get openings for or DIRECTIONS.AUTO for all openings
     * @returns {OpeningContext[]} The corresponding openings of the room context
     */
    getOpenings(side = DIRECTIONS.AUTO)
    {
        if (side === DIRECTIONS.AUTO)
        {
            return [].concat(...Object.values(this.openings));
        }

        return this.openings[side] ?? [];
    }

    /**
     * Creates an opening in the room context from coordinates.
     * @param {number} x The x-coordinate of the opening, relative to the room
     * @param {number} y The y-coordinate of the opening, relative to the room
     * @param {DIRECTIONS} side The side of the room where the opening is located
     * @returns {OpeningContext} The created opening context
     */
    addOpening(x, y, side)
    {
        let opening_context = new OpeningContext(this, x, y, side);
        (this.openings[side] ??= []).push(opening_context);
        return opening_context;
    }

    /**
     * Creates an opening in the room context from a side and a portion.
     * @param {?number} part The position of the opening along the side, as a fraction (0 to 1)
     * @param {DIRECTIONS} side The side of the room where the opening is located
     * @returns {OpeningContext} The created opening context
     */
    createOpening(part = 0.5, side = DIRECTIONS.AUTO)
    {
        let x = 0;
        let y = 0;

        side ??= this.dir;
        if (side % 2 == 0)
        {
            x = Math.floor(this.width * part);
            if (side == DIRECTIONS.BOTTOM)
                y = this.height;
        }
        else
        {
            if (side == DIRECTIONS.RIGHT)
                x = this.width;
            y = Math.floor(this.height * part);
        }

        return this.addOpening(x, y, side);
    }
}