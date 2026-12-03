import { DIRECTIONS } from '../DirectionsEnum.js';
import { BaseRoom } from './BaseRoom.js';

export class MarginRoom extends BaseRoom
{
    constructor(...args)
    {
        super(...args);

        this.vertical_margin = 0;
        this.horizontal_margin = 0;
    }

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