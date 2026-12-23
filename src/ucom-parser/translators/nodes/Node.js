import { NodeComponent } from '../node-components/NodeComponent.js';

export class Node extends NodeComponent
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
        throw new Error('Syntax error: Unexpected token ' + token.text + '');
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

    flatten()
    {
        function loop(components, indent = 0)
        {
            var string = '';
            Object.entries(components).forEach((entry) =>
            {
                let [ key, component ] = entry;
                if (component.text)
                {
                    if (!component.text?.trim().length) return;

                    string += ' '.repeat(indent * 2) + '- ' + key + ': ' + component.text + '\n';
                }
                else if (Object.values(component.components).length)
                {
                    string += ' '.repeat(indent * 2) + key + '/\n';
                    string += loop(component.components, indent + 1);
                }
            });

            return string;
        }

        return loop(this.components);
    }
}