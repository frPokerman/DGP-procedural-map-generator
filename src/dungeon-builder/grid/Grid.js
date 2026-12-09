import { BaseRenderer } from '../renderer/BaseRenderer.js';
import { DIRECTIONS } from '../DirectionsEnum.js';
import { RoomContext } from '../contexts/RoomContext.js';

/**
 * Represents a grid of cells where rooms can be placed.
 */
export class Grid
{
    /**
     * Creates a new grid.
     * @param {number} cell_size The size of each cell
     * @param {number} width The width of the grid, in cells
     * @param {number} height The height of the grid, in cells
     * @param {Object} default_opening The default opening configuration for rooms placed automatically in the grid
     */
    constructor(cell_size, width, height, default_opening = null)
    {
        /**
         * The width of the grid, in cells.
         * @type {number}
         */
        this.width = width;

        /**
         * The height of the grid, in cells.
         * @type {number}
         */
        this.height = height ?? width;

        /**
         * The size of each cell.
         * @type {number}
         */
        this.cell_size = cell_size;

        /**
         * The default opening configuration for rooms placed automatically in the grid.
         * @type {Object}
         */
        this.default_opening = default_opening ?? {
            room_direction: DIRECTIONS.AUTO,
            exit_side: DIRECTIONS.AUTO,
            exit_part: 0.5,
            enter_side: DIRECTIONS.AUTO,
            enter_part: 0.5
        };
        
        /**
         * The features (rooms) placed in the grid.
         * @type {RoomContext[]}
         */
        this.features = [];

        /**
         * The binary representation of the grid, where 0 indicates an empty cell and 1 indicates an occupied cell.
         * @type {number[]}
         */
        this.binary_grid = Array.from(Array(width * height).keys()).map(() => 0);
    }

    /**
     * Creates a new paint zone for rendering the grid.
     * @param {HTMLCanvasElement} canvas The canvas element to render on
     * @param {BaseRender} RenderType The type of render to use
     * @returns {BaseRender} A new instance of the specified render type
     */
    getPaintZone(canvas, RenderType = BaseRender)
    {
        return new RenderType(canvas, this.cell_size);
    }

    /**
     * Places a room in the grid at the specified coordinates and direction.
     * @param {BaseRoom} room The room to place
     * @param {number} x The x-coordinate where the room will be placed
     * @param {number} y The y-coordinate where the room will be placed
     * @param {DIRECTIONS} dir The direction in which the room will face
     * @returns {RoomContext} The context of the placed room
     */
    place(room, x, y, dir = DIRECTIONS.DEFAULT)
    {
        let context = new RoomContext(room, dir);
        
        let is_USA = this.freedom_checker(context.height, context.width, context.x, context.y);
        
        if(is_USA == false) throw new Error("Not USA");
        
        context.setPosition(x, y);

        this.features.push(context);
        
        this.binary_grid_value(context.height, context.width, context.x, context.y);

        // TODO: Make a State (design pattern) from RoomContext
        //       depending on whether or not it is connectable
        //       then update the JSDoc @returns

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

                            self.binary_grid_value(new_context.height, new_context.width, new_context.x, new_context.y);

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
    
    // TODO: [ELIOT] Write documentation
    binary_grid_value (height, width, x, y)
    {
        for (let ry = 0; ry < height; ry++)
        {
            for (let rx = 0; rx < width; rx++)
            {
                this.binary_grid[
                    x + rx +
                    (y + ry) * this.width
                ] = 1;
            }
        }
    }

    // TODO: [ELIOT] Write documentation
    freedom_checker (height, width, x, y)
    {
        for (let ry = 0; ry < height; ry++)
        {
            for (let rx = 0; rx < width; rx++)
            {
                if(this.binary_grid [x + rx + (y + ry) * this.width] == 1) return false;
            }
        } return true;
    }

    /**
     * Draws the grid using the specified paint instance.
     * @param {BaseRender} paint The paint instance to use for rendering
     */
    draw(paint)
    {
        for (let room_context of this.features)
        {
            if (!room_context.placed) continue;
            paint.preProcessFeature(room_context);
        }
    }
}