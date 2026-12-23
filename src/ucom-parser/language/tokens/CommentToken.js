import { WrapperToken } from './WrapperToken.js';

export class CommentToken extends WrapperToken
{
    constructor(symbol, ending)
    {
        super(symbol, ending);
    }

    tokenize(data)
    {
        return [];
    }
}