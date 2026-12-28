import { Node } from '../../translators/components/Node.js';

export class BufferNode extends Node
{
    constructor(size)
    {
        super();

        this.size = size;
    }

    add(token)
    {
        if (!token.is_raw_text) this.raiseSyntaxError(token);
        else if (this.syntax_index >= this.size) this.raiseSyntaxError(token);
        
        this.addComponent(token);
        if (this.syntax_index >= this.size) this.close();

        return null;
    }

    static prepare(size)
    {
        return () => new this(size);
    }

    toString()
    {
        return this.constructor.name + '(' + this.size + ') "'
            + this.components.join(' ') + '"';
    }
}