import { TokenSlot } from './TokenSlot.js';

export const MAP_PATTERN = {
    REPEAT          : 0,
    // Be sure to use this when number of tokens
    //   is a multiple of number of types.
    // Or expect non-predictable distribution.
    PROPORTIONATE   : 1,
    COLLATE_FIRST    : 2,
    COLLATE_LAST     : 3
};

export class Mapper extends TokenSlot
{
    constructor(tokens, node_types, mode = MAP_PATTERN.REPEAT)
    {
        super(...tokens);

        tokens = tokens.map((token) => token.text);
        
        this.types_map = Object.fromEntries(
            tokens.map((token) => [ token, null ])
        );

        var i;
        switch (mode)
        {
            case MAP_PATTERN.REPEAT:
                for (i = 0; i < tokens.length; i++)
                {
                    this.types_map[tokens[i]] = node_types[i % node_types.length];
                }
                
                break;
            // TODO: Make this mode more predictable
            case MAP_PATTERN.PROPORTIONATE:
                let cap = tokens.length / node_types.length;
                for (i = 0; i < tokens.length; i++)
                {
                    this.types_map[tokens[i]] = node_types[Math.floor(i / cap)];
                }
                
                break;
            case MAP_PATTERN.COLLATE_FIRST:
                i = 0;
                for (; i <= tokens.length - node_types.length; i++)
                {
                    this.types_map[tokens[i]] = node_types[0];
                }
                for (let j = 1; i < tokens.length; i++, j++)
                {
                    this.types_map[tokens[i]] = node_types[j];
                }
                
                break;
            case MAP_PATTERN.COLLATE_LAST:
                i = 0;
                for (; i < node_types.length; i++)
                {
                    this.types_map[tokens[i]] = node_types[i];
                }
                for (; i < tokens.length; i++)
                {
                    this.types_map[tokens[i]] = node_types[node_types.length - 1];
                }
                
                break;
        }
    }

    map(token)
    {
        for (let t of this.tokens)
        {
            if (token === t) return this.types_map[t.text]();
        }

        return null;
    }
}