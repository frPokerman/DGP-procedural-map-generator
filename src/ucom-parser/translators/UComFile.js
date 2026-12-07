import { Tokens } from '../language/TokensEnum.js';

export class UComFile
{
    constructor()
    {
        this.data = '';
        this.parsed = false;
        
        this.stack = [];
        this.tokens = [];
        this.dependencies = [];

        this.parsed_index = 0;
        // this.expected_symbol
    }

    fill(data, overwrite = false)
    {
        if (overwrite)
        {
            this.data = data.trim();
        }
        else
        {
            this.data += data.trim();
        }
    }

    decide(index)
    {
        for (let token of Tokens.list)
        {
            if (
                token.is_combined &&
                this.data.slice(index, index + token.symbol.length) !== token.symbol
            ) continue;
            else if (this.data[index] !== this.tokens.symbol) continue;

            this.tokens.push(token);
            return token.symbol.length;
        }

        return 1;
    }

    translate(resume = false)
    {
        if (this.data.length == 0) throw new Error('Virtual file was never filled.');

        let i = resume ? this.parsed_index : 0;
        for (; i < this.data.length;)
        {
            i += this.decide(i) || 1;
        }

        return this;
    }

    parse(context)
    {
        // Assert that tokens is not empty
        // And that every dependencies are in context
    }
}