import { BaseRoom } from './BaseRoom.js';

/**
 * A room that has margins between its edges and its hitbox.
 * @extends BaseRoom
 */
export class MarginRoom extends BaseRoom
{
    constructor(width, height, color = 'black')
    {
        super(width, height, color);

        this.vertical_margin = 0;
        this.horizontal_margin = 0;
    }

    /**
     * Sets the space between the room's edges and its hitbox.
     * @param {number} horizontal Size of space between the room horizontal edges and its hitbox.
     * @param {number} vertical Size of space between the room vertical edges and its hitbox.
     * @returns {MarginRoom} The room instance for chaining.
     */
    setMargins(horizontal = 0, vertical = 0)
    {
        this.vertical_margin = vertical;
        this.horizontal_margin = horizontal;
        return this;
    }

    draw(paint, context)
    {
        if (context.dir % 2 == 1)
        {
            paint.square(
                context.x + this.horizontal_margin,
                context.y + this.vertical_margin,
                this.width - 2 * this.horizontal_margin,
                this.height - 2 * this.vertical_margin,
                this.color
            )
        }
        else
        {
            paint.square(
                context.x + this.vertical_margin,
                context.y + this.horizontal_margin,
                this.height - 2 * this.vertical_margin,
                this.width - 2 * this.horizontal_margin,
                this.color
            )
        }
    }
}