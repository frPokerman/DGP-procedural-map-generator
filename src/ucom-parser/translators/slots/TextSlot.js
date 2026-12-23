import { Slot } from './Slot.js';

export class TextSlot extends Slot
{
    match(token)
    {
        return token.is_raw_text;
    }
}