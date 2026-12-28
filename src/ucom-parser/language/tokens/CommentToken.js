import { WrapperToken } from './WrapperToken.js';

export class CommentToken extends WrapperToken
{
    constructor(symbol, ending, includes_ending)
    {
        super(symbol, ending, includes_ending);
        
        this.ignore_me = true;
    }

    tokenize(data)
    {
        return [];
    }
}