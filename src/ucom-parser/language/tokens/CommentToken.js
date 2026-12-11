import { Token } from './Token.js';

export class CommentToken extends Token
{
    constructor(symbol, ending)
    {
        super(symbol);
        this.is_comment = true;
        this.ending = ending;
    }
}