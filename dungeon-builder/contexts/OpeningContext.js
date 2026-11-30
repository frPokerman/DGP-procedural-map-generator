import { Context } from './Context.js';

export class OpeningContext extends Context
{
    constructor(room_context, ...args)
    {
        super(...args);
        this.room_context = room_context;
    }

    connect(enter)
    {
        let x = this.room_context.x + this.x;
        let y = this.room_context.y + this.y;

        enter.room_context.setPosition(
            x - enter.x, y - enter.y
        );

        return enter.room_context;
    }
}