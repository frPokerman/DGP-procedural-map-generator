import { CommentToken } from './CommentToken.js';
import { Token } from './Token.js';
import { WrapperToken } from './WrapperToken.js';

export const Tokens = {
    Enum: {
        // Single characters
        LINEBREAK: new Token('\n'),
        BLOCK_OPEN: new Token('{'),
        BLOCK_CLOSE: new Token('}'),
        PARAM_OPEN: new Token('('),
        PARAM_CLOSE: new Token(')'),
        CONSTRAINT_OPEN: new Token('<'),
        CONSTRAINT_CLOSE: new Token('>'),
        ASSIGN: new Token('='),
        SEPARATOR: new Token(','),
        ALIAS: new Token('@'),

        // Combined tokens
        DEFINE: new Token('define'),
        INHERIT: new Token('inherit'),
        TYPE: new Token('is'),
        ARRAY: new Token('[]'),

        // Wrapper tokens
        COMMENT: new CommentToken('#', '\n', false),
        COMMENT_OPEN: new CommentToken('/*', '*/'),
        QUOTE: new WrapperToken('"', '"')
    },
    list: []
};

Tokens.list = Object.values(Tokens.Enum);