/**
 * Base class for all painters.
 */
export class BaseRender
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

    /**
     * Pre-processes a feature before drawing it.
     * @param {RoomContext} context The context of the feature to draw
     */
    preProcessFeature(context)
    {
        context.room.draw(this, context);
    }
}