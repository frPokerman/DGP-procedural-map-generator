import { Node } from '../../translators/components/Node.js';
import { Tokens } from '../tokens/TokensEnum.js';
import { ExpressionNode } from './ExpressionNode.js';

export class OrderedObjectNode extends Node
{
    constructor()
    {
        super();

        this.current_expression = null;
        this.expect_close = false;
    }

    add(token)
    {
        if (token === Tokens.Enum.LINEBREAK)
        {
            if (this.current_expression !== null) this.expect_close = true;
            
            return null;
        }
        else if (token === Tokens.Enum.PARAM_CLOSE)
        {
            this.close();
            return null;
        }

        if (this.expect_close) throw this.raiseSyntaxError(Tokens.Enum.LINEBREAK);
        else if (token === Tokens.Enum.SEPARATOR)
        {
            if (this.current_expression === null) this.raiseSyntaxError(token);
            
            this.current_expression.close();
            return this.current_expression = null;
        }
        
        this.current_expression ??= this.addComponent(new ExpressionNode());
        return this.current_expression.add(token);
    }
}