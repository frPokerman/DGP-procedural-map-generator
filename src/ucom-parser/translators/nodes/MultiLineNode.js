import { Node } from './Node.js';
import { Tokens } from '../../language/tokens/TokensEnum.js';

export class MultiLineNode extends Node
{
    doIgnore(token)
    {
        if (token === Tokens.Enum.LINEBREAK);
        return super.doIgnore(token);
    }
}