import { Tokens } from '../../language/tokens/TokensEnum.js';
import { NodeMapper } from '../node-matches/NodeMapper.js';
import { BufferNode } from './BufferNode.js';
import { IndexedNode } from './IndexedNode.js';
import { ObjectNode } from './ObjectNode.js';
import { OrderedObjectNode } from './OrderedObjectNode.js';

export class DefinitionNode extends IndexedNode
{
    static slots = {
        'alias': new NodeMapper([ Tokens.Enum.ALIAS ], [ BufferNode.prepare(1) ]),
        'inherit': new NodeMapper([ Tokens.Enum.INHERIT ], [ BufferNode.prepare(1) ]),
        'body': new NodeMapper(
            [ Tokens.Enum.BLOCK_OPEN    , Tokens.Enum.PARAM_OPEN ],
            [ ObjectNode.prepare()      , OrderedObjectNode.prepare() ]
        )
    };

    open()
    {
        return this.setComponent('header', new BufferNode(2), false);
    }

    add(token)
    {
        if (token === Tokens.Enum.LINEBREAK) return null;
        
        return super(token);
    }
}