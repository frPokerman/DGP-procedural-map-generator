import { TextComponent } from '../../translators/node-components/TextComponent.js';

export class Token extends TextComponent
{
    constructor(symbol)
    {
        super(symbol);
        
        this.is_raw_text = false;
    }
    
    tokenize(data)
    {
        return data.trim().split(' ').map((word) => new TextComponent(word.trim()));
    }
    
    *openToken()
    {
        
    }
}