import { DIRECTIONS } from '../DirectionsEnum.js';
import { RoomContext } from '../contexts/RoomContext.js';

export class BaseRoom
{
    constructor(width, height, color = 'black')
    {
        this.width = width;
        this.height = height;
        this.color = color;
    }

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