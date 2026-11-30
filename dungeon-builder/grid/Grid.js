import { BaseRender } from '../render/BaseRender.js';
import { DIRECTIONS } from '../DirectionsEnum.js';
import { GridContext } from '../contexts/GridContext.js';
import { RoomContext } from '../contexts/RoomContext.js';

export class Grid
{
    constructor(width, height, cell_size, dir = DIRECTIONS.DEFAULT)
    {
        this.width = width;
        this.height = height ?? width;

        this.context = new GridContext(cell_size, 0, 0, dir);
        this.cells = [];
        this.features = [];
        this.build_index = 0;
        
        this.move_next = false;
        this.last_move_dir = null;
    }

    getPaintZone(canvas, RenderType = BaseRender)
    {
        return new RenderType(canvas, this.context.cell_size);
    }

    move(x, y)
    {
        if (x?.length == 2)
        {
            y = x[1];
            x = x[0];
        }

        this.context.x += x;
        this.context.y += y;
    }

    place2(feature, dir = null)
    {
        dir ??= this.context.dir;
        let room_context = new RoomContext(feature, dir);
        this.features.push(room_context);

        return room_context;
    }

    place(feature, dir = null, auto_move = true)
    {
        dir ??= this.context.dir;

        let context = new RoomContext(feature, dir);
        this.features.push(context);
        
        if (this.move_next)
        {
            this.move_next = false;

            if (this.last_move_dir == DIRECTIONS.LEFT)
                this.move(-context.width, 0);
            else if (this.last_move_dir == DIRECTIONS.TOP)
                this.move(0, -context.height);
        }

        context.setPosition(this.context.x, this.context.y);

        let enter = DIRECTIONS.invert(this.last_move_dir);
        if (this.last_move_dir !== null && context.getOpenings(enter).length < 1)
        {
            context.createOpening(0.5, enter);
        }

        if (auto_move)
        {
            this.last_move_dir = dir;

            if (dir == DIRECTIONS.TOP || dir == DIRECTIONS.LEFT)
            {
                this.move_next = true;
            }
            else if (dir == DIRECTIONS.RIGHT)
            {
                this.move(context.width, 0);
            }
            else if (dir == DIRECTIONS.BOTTOM)
            {
                this.move(0, context.width);
            }
        }
    }

    draw(paint)
    {
        for (let room_context of this.features)
        {
            if (!room_context.placed) continue;
            paint.preProcessFeature(room_context);
        }
        
        this.build_index = this.features.length;
    }
}