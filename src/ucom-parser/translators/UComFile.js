import { IFillableStream } from './IFillableStream.js';
import { Tokens } from '../language/tokens/TokensEnum.js';
import { Node } from './nodes/Node.js';

export class UComFile extends IFillableStream
{
    constructor()
    {
        super();

        this.translated = false;
        this.parsed = false;
        
        this.node = new Node();
        this.stack = [];
        this.tokens = [];
        this.dependencies = [];

        this.parsed_index = 0;
        this.token_start = 0;
    }

    get deepest_node()
    {
        return this.stack.length == 0 ? this.node : this.stack[this.stack.length - 1];
    }

    changeToken(index)
    {
        this.deepest_node.fill(
            this.data.slice(this.token_start, index).trim()
        );
    }

    closeNode()
    {
        if (this.stack.length < 1) return;
        
        let node = this.stack.pop();
        this.deepest_node.add(node);
    }

    decide(index)
    {
        if (this.data[index] === ' ') return 1;

        for (let token of Tokens.list)
        {
            if (this.data.slice(index, index + token.length) !== token.text) continue;

            this.changeToken(index);
            while (this.deepest_node.endings?.includes(token) && this.stack.length >= 1)
            {
                this.closeNode();
            }

            this.tokens.push(token);
            this.token_start = index + token.length;

            if (token.opens_node) this.stack.push(token.openNode());
            this.deepest_node.add(token);
            
            return token.length;
        }

        return 1;
    }

    translate(resume = false)
    {
        if (this.data.length == 0) throw new Error('Virtual file was never filled.');

        for (let i = resume ? this.parsed_index : 0; i < this.data.length;)
        {
            i += this.decide(i) || 1;
        }

        return this;
    }

    parse(context)
    {
        // Assert that tokens is not empty
        // And that every dependencies are in context
    }
}