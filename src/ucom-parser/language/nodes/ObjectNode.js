import { Tokens } from '../../language/tokens/TokensEnum.js';
import { Node } from '../../translators/components/Node.js';
import { PropertyNode } from './PropertyNode.js';

export class ObjectNode extends Node
{
    open()
    {
        return this.addComponent(new PropertyNode());
    }

    add(token)
    {
        if (token === Tokens.Enum.LINEBREAK) return null;
        else if (token === Tokens.Enum.BLOCK_CLOSE)
        {
            this.close();
            return null;
        }
        else
        {
            let property = this.addComponent(new PropertyNode());
            property.add(token);
            return property;
        }
    }
}