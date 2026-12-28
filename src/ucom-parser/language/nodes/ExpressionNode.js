import { Tokens } from '../../language/tokens/TokensEnum.js';
import { BufferNode } from './BufferNode.js';
import { Node } from '../../translators/components/Node.js';
import { ObjectNode } from './ObjectNode.js';
import { OrderedObjectNode } from './OrderedObjectNode.js';

export class ExpressionNode extends Node
{
    add(token)
    {
        if (token === Tokens.Enum.LINEBREAK) this.close();
        else if (token === Tokens.Enum.BLOCK_OPEN)
        {
            return this.addComponent(new ObjectNode());
        }
        else if (token === Tokens.Enum.PARAM_OPEN)
        {
            return this.addComponent(new OrderedObjectNode());
        }
        else if (token === Tokens.Enum.QUOTE)
        {
            return this.addComponent(new BufferNode(1));
        }
        else if (token.is_raw_text)
        {
            this.addComponent(token);
        }

        return null;
    }
}