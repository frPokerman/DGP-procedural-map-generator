import { IFillableStream } from './IFillableStream.js';
import { Tokens } from '../language/tokens/TokensEnum.js';
import { FileNode } from '../language/nodes/FileNode.js';
import { TextComponent } from './components/TextComponent.js';

export class UComFile extends IFillableStream
{
    constructor()
    {
        super();

        this.translated = false;
        this.parsed = false;
        
        this.node = new FileNode();
        this.stack = [];
        this.tokens = [];
        this.dependencies = [];
        
        this.token_start = 0;
        this.token_end = 0;

        this.openNode(this.node.open());
    }

    get deepest_node()
    {
        return this.stack.length == 0 ? this.node : this.stack[this.stack.length - 1];
    }

    changeToken(index)
    {
        if (text.length == 0) return;
        
        this.tokens.push(
            ...text.split(' ').map((word) => new TextComponent(word.trim()))
        );
    }

    decide(index)
    {
        if (this.data[index] === ' ') return 1;

        for (let token of Tokens.list)
        {
            if (this.data.slice(index, index + token.length) !== token.text) continue;

            this.tokens.push(
                ...token.tokenize(this.data.slice(this.token_end, index))
            );
            
            this.token_end = index + token.length;

            let token_state = token.openToken();

            while (!token_state.next(this.data[this.token_end]).done)
            {
                this.token_end++;
                if (this.token_end >= this.data.length) break;
            }
            
            this.tokens.push(token);
            
            return this.token_end - index;
        }

        return 1;
    }

    translate()
    {
        if (this.data.length == 0) throw new Error('Virtual file was never filled.');

        for (let i = 0; i < this.data.length;)
        {
            i += this.decide(i) || 1;
        }

        this.translated = true;
    }

    openNode(node)
    {
        if (node === null) return;

        this.stack.push(node);
        this.openNode(node.open());
    }

    closeNode()
    {
        // if (this.stack.length < 1) return;
        this.stack.pop();
    }

    parse(dependencies)
    {
        // TODO: Check that every dependencies are given

        if (!this.translated) this.translate();
        
        for (let token of this.tokens)
        {
            this.openNode(this.deepest_node.add(token));

            while (this.deepest_node.closed && this.stack.length > 0)
                this.closeNode();
        }
    }
}