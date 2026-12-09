import { BaseRender } from './BaseRender.js';
import { DIRECTIONS } from '../DirectionsEnum.js';

/**
 * A render class that allows to visualize the grid and its features in a step-by-step manner.
 * @extends BaseRender
 */
export class TestRender extends BaseRender
{
    constructor(canvas, unit)
    {
        super(canvas, unit);

        /**
         * The outline color used for previewing features in the grid.
         * @type {string}
         */
        this.preview_color = '#404040';

        /**
         * The color used for previewing hitboxes in the grid.
         * @type {string}
         */
        this.preview_hitbox_color = '#47d46a';

        /**
         * The width of the outline used for previewing features in the grid.
         * @type {number}
         */
        this.preview_border_width = 2;

        /**
         * Whether to wait for interaction before drawing each feature.
         * @type {boolean}
         */
        this.wait_for_interaction = true

        /**
         * Whether to clear rendered hitboxes when drawing a non-full feature.
         * @type {boolean}
         */
        this.keep_hitbox = false;
        
        /**
         * A callback to resume the drawing process.
         * @type {Function|null}
         */
        this.interact = null;

        /**
         * @typedef {Object} DrawTask
         * @property {Object} context - The context of the feature to be drawn.
         * @property {Array<number>|null} box - The bounding box of the feature to be drawn, or null if not set.
         */

        /**
         * A queue of drawing tasks to be processed in the drawing cycle.
         * @type {Array<DrawTask>}
         */
        this.draw_queue = [];

        /**
         * The number of steps to skip before drawing the next feature.
         * @type {number}
         */
        this.forward_step = 0;

        /**
         * Whether the drawing process is currently in progress.
         * @type {boolean}
         */
        this.is_drawing = false;

        this.setExecutionMode(this.wait_for_interaction);
    }

    /**
     * Handles a step in the drawing process.
     */
    onStep()
    {
        if (this.wait_for_interaction && this.interact !== null)
        {
            this.interact();
            this.interact = null;
        }
    }

    /**
     * Sets the execution mode for the render.
     * @param {boolean} do_wait Whether to wait for interaction before drawing each feature.
     */
    setExecutionMode(do_wait)
    {
        this.wait_for_interaction = do_wait;

        if (do_wait)
        {
            window.addEventListener('click', this.onStep.bind(this));
        }
        else
        {
            window.removeEventListener('click', this.onStep.bind(this));
        }
    }

    /**
     * Pauses the drawing process until the user interacts (e.g., clicks).
     * @returns {Promise<void>} A promise that resolves when the user interacts.
     */
    async waitForInteraction()
    {
        if (!this.wait_for_interaction) return;
        
        await new Promise((resolve) => this.interact = resolve);
    }

    /**
     * Executes the drawing cycle, processing the draw queue and rendering features step by step.
     * @returns {Promise<boolean>} A promise that resolves to true if the drawing cycle completed, false if it was already in progress.
     */
    async drawCycle()
    {
        if (this.is_drawing) return false;

        this.is_drawing = true;

        while (this.draw_queue.length > 0)
        {
            let { context, box } = this.draw_queue.shift();

            if (box === null)
            {
                console.error('Something went wrong X/');
                debugger;
            }

            if (this.forward_step > 0)
            {
                this.forward_step--;
            }
            else
            {
                this.arrow(
                    context.x + context.width / 2 - 0.5,
                    context.y + context.height / 2 - 0.5,
                    context.dir
                );
                
                this.stroke(
                    context.x, context.y,
                    context.width, context.height,
                    this.preview_hitbox_color, this.preview_border_width
                );

                this.stroke(
                    box[0], box[1],
                    box[2], box[3],
                    this.preview_color, this.preview_border_width
                );

                for (let opening of context.getOpenings())
                {
                    this.arrow(
                        context.x + opening.x - (opening.dir == DIRECTIONS.RIGHT ? 1 : 0),
                        context.y + opening.y - (opening.dir == DIRECTIONS.BOTTOM ? 1 : 0),
                        opening.dir,
                        'red'
                    );
                }

                if (this.wait_for_interaction)
                    await this.waitForInteraction();

                if (!this.keep_hitbox)
                {
                    this.context.clearRect(
                        context.x * this.unit,
                        context.y * this.unit,
                        context.room.width * this.unit,
                        context.room.height * this.unit
                    );
                }
            }

            super.square(...box);
        }

        this.is_drawing = false;
    }
    
    /**
     * Draws a stroked rectangle.
     * @param {*} x The x-coordinate of the rectangle's top-left corner
     * @param {*} y The y-coordinate of the rectangle's top-left corner
     * @param {*} w The width of the rectangle
     * @param {*} h The height of the rectangle
     * @param {*} color The color of the rectangle's border
     * @param {*} border_width The width of the rectangle's border
     */
    stroke(x, y, w, h, color = 'black', border_width = 2)
    {
        this.context.strokeStyle = color;
        this.context.lineWidth = border_width;
        this.context.strokeRect(
            x * this.unit + this.preview_border_width,
            y * this.unit + this.preview_border_width,
            w * this.unit - 2 * this.preview_border_width,
            h * this.unit - 2 * this.preview_border_width
        );
    }

    square(x, y, w, h, color = 'black')
    {
        this.draw_queue.slice(-1)[0].box = [ x, y, w, h, color ];
        this.drawCycle();
    }

    /**
     * Draws an arrow.
     * @param {*} x The x-coordinate of the arrow's tip
     * @param {*} y The y-coordinate of the arrow's tip
     * @param {*} dir The direction of the arrow
     * @param {*} color The color of the arrow
     */
    arrow(x, y, dir = DIRECTIONS.DEFAULT, color = 'black')
    {
        let h = Math.cos(30 * Math.PI / 180);

        this.context.fillStyle = color;
        this.context.beginPath();
        if (dir == DIRECTIONS.TOP)
        {
            this.context.moveTo(x * this.unit, (y + 1) * this.unit);
            this.context.lineTo((x + 0.5) * this.unit, (y + 1 - h) * this.unit);
            this.context.lineTo((x + 1) * this.unit, (y + 1) * this.unit);
        }
        else if (dir == DIRECTIONS.RIGHT)
        {
            this.context.moveTo(x * this.unit, y * this.unit);
            this.context.lineTo((x + h) * this.unit, (y + 0.5) * this.unit);
            this.context.lineTo(x * this.unit, (y + 1) * this.unit);
        }
        else if (dir == DIRECTIONS.BOTTOM)
        {
            this.context.moveTo(x * this.unit, y * this.unit);
            this.context.lineTo((x + 0.5) * this.unit, (y + h) * this.unit);
            this.context.lineTo((x + 1) * this.unit, y * this.unit);
        }
        else if (dir == DIRECTIONS.LEFT)
        {
            this.context.moveTo((x + 1) * this.unit, y * this.unit);
            this.context.lineTo((x + 1 - h) * this.unit, (y + 0.5) * this.unit);
            this.context.lineTo((x + 1) * this.unit, (y + 1) * this.unit);
        }
        this.context.fill();
    }

    preProcessFeature(context)
    {
        this.draw_queue.push({ context, box: null });

        super.preProcessFeature(context);
    }
}