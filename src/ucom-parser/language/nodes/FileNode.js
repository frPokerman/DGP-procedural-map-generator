import { Tokens } from '../../language/tokens/TokensEnum.js';
import { DefinitionNode } from './DefinitionNode.js';
import { Node } from '../../translators/components/Node.js';

export class FileNode extends Node
{
    add(token)
    {
        if (token === Tokens.Enum.LINEBREAK) return null;
        else if (token !== Tokens.Enum.DEFINE) this.raiseSyntaxError(token);
        
        return this.addComponent(new DefinitionNode());
    }
}