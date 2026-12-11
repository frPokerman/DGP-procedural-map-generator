import { Node } from '../../translators/nodes/Node.js';
import { NodeBuffer } from '../../translators/node-components/NodeBuffer.js';

export class Token extends NodeBuffer
{
    constructor(symbol, NodeType = Node)
    {
        super(symbol);
        this.NodeType = NodeType;
        
        this.nodes = [];
        this.opens_node = NodeType !== Node;

        this.is_comment = false;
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

        let primary = new this.NodeType(this.nodes[0]);
        let node = primary;
        for (let endings of this.nodes.slice(1))
        {
            node = node.add(new Node(endings));
        }

        return primary;
    }
}