import { BaseComponent } from '../components/BaseComponent.js';

export class Node extends BaseComponent
{
    constructor()
    {
        super();
        
        this.components = [];
        this.syntax_index = 0;
        this.closed = false;
    }

    raiseSyntaxError(token)
    {
        throw new Error(
            'Syntax error: Unexpected token ' + token
            + ' for ' + this.constructor.name
            + ':' + this.syntax_index
        );
    }

    add(token)
    {
        this.addComponent(token);
        return null;
    }

    addComponent(component, increment = 1)
    {
        this.components.push(component);
        this.syntax_index += increment;
        return component;
    }

    open()
    {
        return null;
    }

    close()
    {
        this.closed = true;
    }

    static prepare()
    {
        return () => new this();
    }

    toString()
    {
        return this.constructor.name + '/\n'
            + Object.entries(this.components).map(
                (entry) => entry[0] + ': ' + (entry[1]?.toString().replaceAll('\n', '\n  ') ?? 'null')
            ).filter((c) => c?.trim().length).join('\n');
    }
}