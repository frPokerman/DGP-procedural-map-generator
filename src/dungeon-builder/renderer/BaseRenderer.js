import { DIRECTIONS } from '../DirectionsEnum.js';

/**
 * Base class for all painters.
 */
export class BaseRenderer
{
    /**
     * Creates a new painter.
     * @param {HTMLCanvasElement} canvas The canvas where to draw
     * @param {number} unit The size of a unit (i.e. a cell)
     */
    constructor(canvas, unit)
    {
        /**
         * The canvas where to draw.
         * @type {HTMLCanvasElement}
         */
        this.canvas = canvas;
        
        /**
         * The 2D rendering context of the canvas.
         * @type {CanvasRenderingContext2D}
         */
        this.context = canvas.getContext('2d');

        /**
         * The size of a unit (i.e. a cell).
         * @type {number}
         */
        this.unit = unit;
    }
    
    /**
     * Draws a square.
     * @param {number} x The x-coordinate of the square's top-left corner
     * @param {number} y The y-coordinate of the square's top-left corner
     * @param {number} w The width of the square
     * @param {number} h The height of the square
     * @param {string} color The color of the square
     */
    square(x, y, w, h, color = 'black')
    {
        this.context.fillStyle = color;
        this.context.fillRect(
            x * this.unit, y * this.unit,
            w * this.unit, h * this.unit
        );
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

    /**
     * Pre-processes a feature before drawing it.
     * @param {RoomContext} context The context of the feature to draw
     */
    preProcessFeature(context)
    {
        context.room.draw(this, context);
    }
}