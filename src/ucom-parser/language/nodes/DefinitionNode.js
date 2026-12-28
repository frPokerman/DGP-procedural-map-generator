import { Tokens } from '../../language/tokens/TokensEnum.js';
import { Mapper } from '../../translators/slots/Mapper.js';
import { TextSlot } from '../../translators/slots/TextSlot.js';
import { BufferNode } from './BufferNode.js';
import { IndexedNode } from './IndexedNode.js';
import { ObjectNode } from './ObjectNode.js';
import { OrderedObjectNode } from './OrderedObjectNode.js';

export class DefinitionNode extends IndexedNode
{
    static slots = {
        'type': new TextSlot(),
        'name': new TextSlot(),
        'alias': new Mapper([ Tokens.Enum.ALIAS ], [ BufferNode.prepare(1) ]),
        'inherit': new Mapper([ Tokens.Enum.INHERIT ], [ BufferNode.prepare(1) ]),
        'body': new Mapper(
            [ Tokens.Enum.BLOCK_OPEN    , Tokens.Enum.PARAM_OPEN        ],
            [ ObjectNode.prepare()      , OrderedObjectNode.prepare()   ]
        )
    };

    add(token)
    {
        if (token === Tokens.Enum.LINEBREAK) return null;
        
        return super.add(token);
    }
}