import { TextComponent } from '../../translators/components/TextComponent.js';
import { Token } from './Token.js';

export class WrapperToken extends Token
{
    constructor(symbol, ending, ignore_ending = true)
    {
        super(symbol);

        this.ending = ending;
        // True if the ending must NOT be parsed as a Token / TextComponent.
        // In both cases, the ending is not included in the text returned by readContent().
        this.ignore_ending = ignore_ending;
    }

    tokenize(data)
    {
        return [ new TextComponent(data.trim()) ];
    }
    
    // TODO: Make a custom generator
    *readContent()
    {
        let selection = '';
        let text = '';
        var c;

        while (selection !== this.ending)
        {
            c = yield {
                step: text.length + selection.length, text
            };

            if (this.ending.startsWith(selection + c))
            {
                selection += c;
            }
            else
            {
                text += selection + c;
                selection = '';
            }
        }

        return {
            text,
            step: text.length + (this.ignore_ending ? selection.length : 0)
        };
    }
}