import { DIRECTIONS } from '../DirectionsEnum.js';
import { Context } from './Context.js';

/**
 * Represents the context of an opening in a room, including its position and the room it belongs to.
 * @extends Context
 */
export class OpeningContext extends Context
{
    /**
     * Creates a new opening context.
     * @param {RoomContext} room_context The context of the room to which this opening belongs
     * @param {number} x The x-coordinate of the opening's position
     * @param {number} y The y-coordinate of the opening's position
     * @param {DIRECTIONS} dir The direction of the opening
     */
    constructor(room_context, x, y, dir = DIRECTIONS.DEFAULT)
    {
        super(x, y, dir);

        /**
         * The context of the room to which this opening belongs.
         * @type {RoomContext}
         */
        this.room_context = room_context;
    }

    /**
     * Connects this opening to another opening, adjusting the position of the other opening's room context accordingly.
     * @param {OpeningContext} enter The opening context to connect to this opening
     * @returns {RoomContext} The adjusted room context of the connected opening
     */
    connect(enter)
    {
        let x = this.room_context.x + this.x;
        let y = this.room_context.y + this.y;

        enter.room_context.setPosition(
            x - enter.x, y - enter.y
        );

        return enter.room_context;
    }
}