import { NodeComponent } from './NodeComponent.js';

export class TextComponent extends NodeComponent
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