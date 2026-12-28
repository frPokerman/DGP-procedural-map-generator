import { Tokens } from '../../language/tokens/TokensEnum.js';
import { Mapper } from '../../translators/slots/Mapper.js';
import { TextSlot } from '../../translators/slots/TextSlot.js';
import { ExpressionNode } from './ExpressionNode.js';
import { IndexedNode } from './IndexedNode.js';

export class PropertyNode extends IndexedNode
{
    static slots = {
        'name': new TextSlot(),
        'expression': new Mapper([ Tokens.Enum.ASSIGN ], [ ExpressionNode.prepare(true) ])
    };

    toString()
    {
        if (!this.components.expression) return 'null';
        
        return this.constructor.name + ' '
            + this.components.name + '/\n'
            + this.components.expression.toString().split('\n').slice(1).join('\n');
    }
}