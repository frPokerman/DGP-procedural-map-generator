import { Node } from '../../translators/nodes/Node.js';
import { NodeBuffer } from '../../translators/node-components/NodeBuffer.js';

export class Token extends NodeBuffer
{
    constructor(symbol, opens_node = false)
    {
        super(symbol);
        this.opens_node = opens_node;

        this.nodes = [];
    }

    closeAt(...tokens)
    {
        if (tokens?.length == 0)
        {
            this.nodes = [];
            this.opens_node = false;
        }
        else
        {
            this.nodes[0] = tokens;
            this.opens_node = true;
        }
    }

    setNodes(endings)
    {
        this.nodes = endings;
        this.opens_node = true;
    }

    openNode()
    {
        if (!this.opens_node || this.nodes.length < 1) return null;

        let primary = new Node(this.nodes[0]);
        let node = primary;
        for (let endings of this.nodes.slice(1))
        {
            node = node.add(new Node(endings));
        }

        return primary;
    }
}