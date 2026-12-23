import { Tokens } from '../../language/tokens/TokensEnum.js';
import { Mapper } from '../../translators/slots/Mapper.js';
import { TextSlot } from '../../translators/slots/TextSlot.js';
import { ExpressionNode } from './ExpressionNode.js';
import { IndexedNode } from './IndexedNode.js';
import { OrderedObjectNode } from './OrderedObjectNode.js';

export class PropertyNode extends IndexedNode
{
    static slots = {
        'name': new TextSlot(),
        'parameters': new Mapper([ Tokens.Enum.PARAM_OPEN ], [ OrderedObjectNode.prepare() ]),
        'expression': new Mapper([ Tokens.Enum.ASSIGN ], [ ExpressionNode.prepare() ])
    };
}