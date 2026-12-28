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
        
        this.token_end = 0;

        this.openNode(this.node.open());
    }

    // TODO: Remove UComFile.stack and seek deepest_node throughout Node.active_node
    get deepest_node()
    {
        return this.stack.length == 0 ? this.node : this.stack[this.stack.length - 1];
    }

    decide(index)
    {
        if (this.data[index] === ' ') return 1;

        for (let token of Tokens.list)
        {
            if (this.data.slice(index, index + token.length) !== token.text) continue;

            this.tokens.push(
                ...TextComponent.createComponents(this.data.slice(this.token_end, index))
            );
            
            this.token_end = index + token.length;

            let token_reader = token.readContent();
            
            let content = { value: { step: 0 } };
            while (!content.done)
            {
                content = token_reader.next(this.data[this.token_end + content.value.step]);

                if (!content.done && this.token_end + content.value.step >= this.data.length)
                    throw new Error('Token ' + token + ' was never closed.');
            }

            this.token_end += content.value.step;

            if (!token.ignore_me) this.tokens.push(token);

            if (content.value.text)
            {
                this.tokens.push(...token.tokenize(content.value.text));
            }
            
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

        // TODO: Includes leading text (token_end -> data.length)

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