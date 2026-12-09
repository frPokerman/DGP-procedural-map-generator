import { BaseRenderer } from './BaseRenderer.js';
import { DIRECTIONS } from '../DirectionsEnum.js';
import { OutlineRenderer } from './OutlineRenderer.js';
import { RoomContext } from '../contexts/RoomContext.js';

/**
 * A render class that allows to visualize the grid and its features in a step-by-step manner.
 * @extends BaseRenderer
 */
export class TestRenderer extends BaseRenderer
{
    constructor(canvas, unit)
    {
        super(canvas, unit);

        /**
         * The color used for previewing hitboxes in the grid.
         * @type {string}
         */
        this.preview_hitbox_color = '#47d46a';

        // TODO: doc
        this.outline_painter = new OutlineRenderer(canvas, unit);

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
        this.interact = null

        /**
         * A queue of rooms to be processed in the drawing cycle.
         * @type {Array<RoomContext>}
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

    get preview_border_width()
    {
        return this.outline_painter.outline_width;
    }

    set preview_border_width(value)
    {
        return this.outline_painter.outline_width = value;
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
            let context = this.draw_queue.shift();
            
            if (this.forward_step > 0)
            {
                this.forward_step--;
            }
            else
            {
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

            super.preProcessFeature(context);
        }

        this.is_drawing = false;
    }

    preProcessFeature(context)
    {
        // Make the room draw its edges
        this.outline_painter.preProcessFeature(context);
        
        // Display the room hitbox
        this.stroke(
            context.x, context.y,
            context.width, context.height,
            this.preview_hitbox_color, this.preview_border_width
        );

        // Display the room direction
        this.arrow(
            context.x + context.width / 2 - 0.5,
            context.y + context.height / 2 - 0.5,
            context.dir
        );

        // Display all of the room openings
        for (let opening of context.getOpenings())
        {
            this.arrow(
                context.x + opening.x - (opening.dir == DIRECTIONS.RIGHT ? 1 : 0),
                context.y + opening.y - (opening.dir == DIRECTIONS.BOTTOM ? 1 : 0),
                opening.dir,
                'red'
            );
        }

        this.draw_queue.push(context);
        this.drawCycle();
    }
}