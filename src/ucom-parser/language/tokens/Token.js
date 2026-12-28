import { TextComponent } from '../../translators/components/TextComponent.js';

export class Token extends TextComponent
{
    constructor(symbol)
    {
        super(symbol);
        
        this.is_raw_text = false;
        this.ignore_me = false;
    }
    
    tokenize(data)
    {
        return TextComponent.createComponents(data);
    }
    
    *readContent()
    {
        return {
            step: 0,
            text: ''
        };
    }
}