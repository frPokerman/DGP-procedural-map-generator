export class BaseRender
{
    constructor(canvas, unit)
    {
        this.context = canvas.getContext('2d');
        this.unit = unit;

        // this.wait_for_interaction = false;
        // this.interact = null;
    }
    
    square(x, y, w, h, color = 'black')
    {
        this.context.fillStyle = color;
        this.context.fillRect(
            x * this.unit, y * this.unit,
            w * this.unit, h * this.unit
        );
    }

    preProcessFeature(context)
    {
        context.draw(this);
    }
}