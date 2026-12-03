import { BaseRender } from './BaseRender.js';
import { DIRECTIONS } from '../DirectionsEnum.js';

export class TestRender extends BaseRender
{
    constructor(...args)
    {
        super(...args);

        this.preview_color = '#404040';
        this.preview_hitbox_color = '#47d46a';
        this.preview_border_width = 2;

        this.setExecutionMode(this.wait_for_interaction = true);
        this.keep_hitbox = false;
        
        this.interact = null;
        this.draw_queue = [];
        this.forward_step = 0;
        this.is_drawing = false;
    }

    ExecutionMode_Trigger()
    {
        if (this.wait_for_interaction && this.interact !== null)
        {
            this.interact();
            this.interact = null;
        }
    }

    setExecutionMode(do_wait)
    {
        this.wait_for_interaction = do_wait;

        if (do_wait)
        {
            window.addEventListener('click', this.ExecutionMode_Trigger.bind(this));
        }
        else
        {
            window.removeEventListener('click', this.ExecutionMode_Trigger.bind(this));
        }
    }

    async waitForInteraction()
    {
        if (!this.wait_for_interaction) return;
        
        await new Promise((resolve) => this.interact = resolve);
    }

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