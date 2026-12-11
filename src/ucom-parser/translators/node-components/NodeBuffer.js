import { NodeComponent } from './NodeComponent.js';

export class NodeBuffer extends NodeComponent
{
    constructor(text)
    {
        super();
        
        this.text = text;
    }

    get length()
    {
        return this.text.length;
    }
}