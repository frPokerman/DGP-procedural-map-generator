import { DIRECTIONS } from '../DirectionsEnum.js';
import { Context } from './Context.js';
import { OpeningContext } from './OpeningContext.js';

export class RoomContext extends Context
{
    constructor(room, dir = DIRECTIONS.DEFAULT)
    {
        super(0, 0, dir);

        this.room = room;
        
        this.placed = false;
        this.openings = {};
    }

    setPosition(x, y)
    {
        this.placed = true;
        this.x = x;
        this.y = y;

        return this;
    }

    get width()
    {
        return this.dir % 2 == 0 ? this.room.height : this.room.width;
    }

    get height()
    {
        return this.dir % 2 == 0 ? this.room.width : this.room.height;
    }

    getOpenings(side = DIRECTIONS.AUTO)
    {
        if (side === DIRECTIONS.AUTO)
        {
            return [].concat(...Object.values(this.openings));
        }

        return this.openings[side] ?? [];
    }

    addOpening(x, y, side)
    {
        let opening_context = new OpeningContext(this, x, y, side);
        (this.openings[side] ??= []).push(opening_context);
        return opening_context;
    }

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

    draw(paint)
    {
        this.room.draw(paint, this);
    }
}