import { BaseComponent } from './BaseComponent.js';

export class TextComponent extends BaseComponent
{
    constructor(text)
    {
        super();
        
        this.text = text;
        this.is_raw_text = true;
    }

    get length()
    {
        return this.text.length;
    }
}