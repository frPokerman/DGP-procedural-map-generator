import { NodeBuffer } from '../node-components/NodeBuffer.js';
import { NodeComponent } from '../node-components/NodeComponent.js';

export class Node extends NodeComponent
{
    constructor(endings)
    {
        super();

        this.components = [];
        this.endings = endings;
    }

    doIgnore(token)
    {
        return false;
    }

    add(...components)
    {
        return this.components[
            this.components.push(...components)
         - 1];
    }

    fill(text)
    {
        if ((text = text.trim()).length < 1) return;

        this.add(...text.split(' ').map((word) => new NodeBuffer(word)));
    }

    flatten()
    {
        function loop(components, indent = 0)
        {
            let string = '';
            for (let component of components)
            {
                if (component.text?.trim().length)
                {
                    string += ' '.repeat(indent * 2) + '- ' + component.text + '\n';
                }
                else if (component.components?.length)
                {
                    string += ' '.repeat(indent * 2) + (indent + 1) + '/\n';
                    string += loop(component.components, indent + 1);
                }
            }

            return string;
        }

        return loop(this.components);
    }
}