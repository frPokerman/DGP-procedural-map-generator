import { DIRECTIONS } from '../DirectionsEnum.js';
import { OpeningContext } from '../contexts/OpeningContext.js';
import { RoomContext } from '../contexts/RoomContext.js';
import { BaseRenderer } from '../renderer/BaseRenderer.js';

/**
 * Base class for all rooms.
 */
export class BaseRoom
{
    /**
     * Creates an instance of a basic square room.
     * @param {number} width The horizontal size of the room, in cells.
     * @param {number} height The vertical size of the room, in cells.
     * @param {string} color A string representation of a color.
     */
    constructor(width, height, color = 'black')
    {
        this.width = width;
        this.height = height;
        this.color = color;
    }

    /**
     * Draws the room on a paint zone.
     * @param {BaseRender} paint The painter object to use for drawing.
     * @param {RoomContext} context The context of the room, including its position and direction.
     */
    draw(paint, context)
    {
        if (context.dir % 2 == 1)
        {
            paint.square(
                context.x, context.y,
                this.width, this.height,
                this.color
            );
        }
        else
        {
            paint.square(
                context.x, context.y,
                this.height, this.width,
                this.color
            );
        }
    }

    /**
     * Create a context of the room, rotate, and open it.
     * @param {?number} room_direction The direction of the room.
     * @param {number} part The portion of the room to open.
     * @param {?number} opening_direction The room side of the opening.
     * @returns {OpeningContext } The context of the newly created opening.
     */
    open(
        room_direction = DIRECTIONS.DEFAULT,
        part = 0.5,
        opening_direction = DIRECTIONS.AUTO
    )
    {
        opening_direction ??= room_direction;
        
        let room_context = new RoomContext(this, room_direction);
        return room_context.createOpening(part, opening_direction);
    }
}