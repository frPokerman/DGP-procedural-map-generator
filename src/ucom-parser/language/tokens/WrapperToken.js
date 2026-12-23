import { TextComponent } from '../../translators/node-components/TextComponent.js';
import { Token } from './Token.js';

export class WrapperToken extends Token
{
    constructor(symbol, ending)
    {
        super(symbol);

        this.ending = ending;
    }

    tokenize(data)
    {
        return [ new TextComponent(data.trim()) ];
    }
    
    *openToken()
    {
        let content = '';
        var c;
        while (content !== this.ending)
        {
            c = yield;
            content = this.ending.startsWith(content + c)
                ? content + c
                : c;
        }

        yield;
    }
}