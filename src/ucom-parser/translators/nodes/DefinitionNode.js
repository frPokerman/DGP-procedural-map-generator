import { Node } from './Node.js';
import { Tokens } from '../../language/tokens/TokensEnum.js';

export class DefinitionNode extends Node
{
    doIgnore(token)
    {
        return token !== Tokens.Enum.LINEBREAK;
    }
}