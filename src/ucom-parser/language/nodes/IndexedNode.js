import { Node } from '../../translators/components/Node.js';

export class IndexedNode extends Node
{
    static slots = {};

    constructor()
    {
        super();
        
        this.slots = this.constructor.slots;

        this.keys = Object.keys(this.slots);
        this.size = this.keys.length;
        this.components = Object.fromEntries(this.keys.map((key) => [ key, null ]));
    }

    raiseSyntaxError(token, key = null)
    {
        key ??= this.keys[this.syntax_index];
        throw new Error(
            'Syntax error: Unexpected token ' + token
            + ' for ' + this.constructor.name
            + ':' + key
        );
    }

    add(token)
    {
        if (this.syntax_index >= this.size) this.raiseSyntaxError(token);
        
        var new_node;
        for (let i = this.syntax_index; i < this.size; i++)
        {
            new_node = this.slots[this.keys[i]].map(token);
            if (new_node === null) continue;
            
            if (i == this.size - 1) this.close();
            
            this.setComponent(this.keys[i], new_node);
            return new_node.open ? new_node : null;
        }

        this.raiseSyntaxError(token);
    }

    addComponent(component, increment = 1)
    {
        this.components[this.slots[this.keys[this.syntax_index]]] = component;
        this.syntax_index += increment;

        return component;
    }

    setComponent(key, component, update_index = true)
    {
        this.components[key] = component;
        if (update_index) this.syntax_index = this.keys.indexOf(key) + 1;

        return component;
    }
}