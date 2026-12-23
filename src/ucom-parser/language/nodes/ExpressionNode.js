import { Tokens } from '../../language/tokens/TokensEnum.js';
import { Types } from '../../language/UComTypes.js';
import { Mapper } from '../../translators/slots/Mapper.js';
import { BufferNode } from './BufferNode.js';
import { Node } from '../../translators/components/Node.js';
import { ObjectNode } from './ObjectNode.js';
import { OrderedObjectNode } from './OrderedObjectNode.js';

export class ExpressionNode extends Node
{
    constructor()
    {
        super();

        this.mapper = new Mapper(
            [ Tokens.Enum.BLOCK_OPEN,   Tokens.Enum.PARAM_OPEN      ,   Tokens.Enum.QUOTE       ],
            [ ObjectNode.prepare()  ,   OrderedObjectNode.prepare() ,   BufferNode.prepare(1)   ]
        );
        
        this.expression_type = Types.UNDEFINED;
        this.inherited_object = null;
    }

    /*
        (A) p = 2
        (B) p = 3.14
        (C) p = "Text"
        (D) p = {
                a = 2
            }
        (E) p = (1, 2, 3)
        (F) p = O(4, 1)
    */

    add(token)
    {
        if (token === Tokens.Enum.LINEBREAK) this.raiseSyntaxError(token);

        let new_node = this.mapper.map(token);
        if (new_node !== null)
        {
            this.expression_type = token === Tokens.Enum.QUOTE ? Types.TEXT : Types.OBJECT;

            this.close();
            return this.addComponent(new_node);
        }
        else if (!token.is_raw_text) this.raiseSyntaxError(token);

        // TODO: INT (A), FLOATS (B), and external Object constructor (F)

        /*
            (F)
            
            this.expression_type = Types.OBJECT;
            this.inherited_object = token.text;
        */

        return null;
    }
}