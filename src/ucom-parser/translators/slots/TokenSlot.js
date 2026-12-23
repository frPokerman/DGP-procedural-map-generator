import { Slot } from './Slot.js';

export class TokenSlot extends Slot
{
    constructor(...tokens)
    {
        super();
        
        this.tokens = tokens;
    }

    match(token)
    {
        return this.tokens.includes(token);
    }

    map(token)
    {
        return this.match(token) ? token : null;
    }
}