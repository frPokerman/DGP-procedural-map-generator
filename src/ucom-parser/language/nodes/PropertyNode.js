import { Tokens } from '../../language/tokens/TokensEnum.js';
import { Types } from '../../language/UComTypes.js';
import { Mapper } from '../../translators/slots/Mapper.js';
import { TextSlot } from '../../translators/slots/TextSlot.js';
import { ExpressionNode } from './ExpressionNode.js';
import { IndexedNode } from './IndexedNode.js';

export class PropertyNode extends IndexedNode
{
    static slots = {
        'name': new TextSlot(),
        'expression': new Mapper([ Tokens.Enum.ASSIGN ], [ ExpressionNode.prepare() ])
    };

    toString()
    {
        if (!this.components.expression) return 'null';
        
        return this.constructor.name + '('
            + Object.keys(Types)[this.components.expression.expression_type] + ') '
            + this.components.name + ' = '
            + (this.components.expression.expression_type == Types.OBJECT
                ? (this.components.expression.inherited_object ?? 'Object') + ' {\n'
                    + this.components.expression.components[0].toString().replaceAll('\n', '\n  ') + '\n}'
                : this.components.expression.components[0].toString());
    }
}