import { BaseRenderer } from './BaseRenderer.js';

export class OutlineRenderer extends BaseRenderer
{
    constructor(canvas, unit)
    {
        super(canvas, unit);

        /**
         * The width of the outlines.
         * @type {number}
         */
        this.outline_width = 2;
    }

    square(x, y, w, h, color = 'black')
    {
        return this.stroke(x, y, w, h, color, this.outline_width);
    }
}