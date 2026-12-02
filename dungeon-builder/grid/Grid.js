import { BaseRender } from '../render/BaseRender.js';
import { DIRECTIONS } from '../DirectionsEnum.js';
import { RoomContext } from '../contexts/RoomContext.js';

export class Grid
{
    constructor(cell_size, width, height, default_opening = null)
    {
        this.width = width;
        this.height = height ?? width;
        this.cell_size = cell_size;

        this.default_opening = default_opening ?? {
            room_direction: DIRECTIONS.AUTO,
            exit_side: DIRECTIONS.AUTO,
            exit_part: 0.5,
            enter_side: DIRECTIONS.AUTO,
            enter_part: 0.5
        };

        this.cells = [];
        this.features = [];
        // this.binary_grid = []; // TODO: [ELIOT]

        // this.build_index = 0;
    }

    getPaintZone(canvas, RenderType = BaseRender)
    {
        return new RenderType(canvas, this.cell_size);
    }

    place(room, x, y, dir = DIRECTIONS.DEFAULT)
    {
        let context = new RoomContext(room, dir);
        
        // TODO: [ELIOT] Assert that grid is free here
        
        context.setPosition(x, y);
        this.features.push(context);

        // TODO: Make a State (design pattern) from RoomContext
        //       depending on whether or not it is connectable

        const self = this;
        function makeConnectable(context)
        {
            return new Proxy(context, {
                get(target, prop, receiver)
                {
                    if (prop === 'connect')
                    {
                        return function connect(room, connection_options = null)
                        {
                            let room_direction = connection_options?.room_direction
                                ?? self.default_opening.room_direction
                                ?? context.dir;
                            let exit_side = connection_options?.exit_side
                                ?? self.default_opening.exit_side
                                ?? room_direction;
                            let enter_side = connection_options?.enter_side
                                ?? self.default_opening.enter_side
                                ?? DIRECTIONS.invert(exit_side);

                            let new_context = context.createOpening(
                                connection_options?.exit_part ?? self.default_opening.exit_part,
                                exit_side
                            ).connect(
                                room.open(
                                    room_direction,
                                    connection_options?.enter_part ?? self.default_opening.enter_part,
                                    enter_side
                                )
                            );
                            self.features.push(new_context);
                            return makeConnectable(new_context);
                        };
                    }
                    else Reflect.get(target, prop, receiver);
                }
            });
        }

        return makeConnectable(context);
    }
    
    draw(paint)
    {
        for (let room_context of this.features)
        {
            if (!room_context.placed) continue;
            paint.preProcessFeature(room_context);
        }
        
        // this.build_index = this.features.length;
    }
}