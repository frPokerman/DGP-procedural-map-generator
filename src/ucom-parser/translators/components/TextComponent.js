import { BaseComponent } from './BaseComponent.js';

export class TextComponent extends BaseComponent
{
    constructor(text)
    {
        super();
        
        this.text = text;
        this.is_raw_text = true;
    }

    static createComponents(data)
    {
        return data.trim().split(' ')
            .filter((text) => text.length > 0)
            .map((word) => new TextComponent(word.trim()));
    }

    get length()
    {
        return this.text.length;
    }

    toString()
    {
        return JSON.stringify(this.text).slice(1, -1);
    }
}