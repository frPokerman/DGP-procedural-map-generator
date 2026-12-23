import { Tokens } from '../../language/tokens/TokensEnum.js';
import { NodeMapper } from '../node-matches/NodeMapper.js';
import { TextSlot } from '../node-matches/TextSlot.js';
import { ExpressionNode } from './ExpressionNode.js';
import { IndexedNode } from './IndexedNode.js';
import { OrderedObjectNode } from './OrderedObjectNode.js';

export class PropertyNode extends IndexedNode
{
    static slots = {
        'name': new TextSlot(),
        'parameters': new NodeMapper([ Tokens.Enum.PARAM_OPEN ], [ OrderedObjectNode.prepare() ]),
        'expression': new NodeMapper([ Tokens.Enum.ASSIGN ], [ ExpressionNode.prepare() ])
    };
}