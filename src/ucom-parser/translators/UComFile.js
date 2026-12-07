import { TokensEnum } from '../language/TokensEnum.js';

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
        let char = this.data[index];

        if (char === 'd')
        {
            // if ()
        }
    }

    translate(resume = false)
    {
        if (this.data.length == 0) throw new Error('Virtual file was never filled.');

        let i = resume ? this.parsed_index : 0;
        for (; i < this.data.length; i++)
        {
            this.decide(i);
        }
    }

    parse(context)
    {
        // Assert that tokens is not empty
        // And that every dependencies are in context
    }
}