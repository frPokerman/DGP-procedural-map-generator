import { MultiLineNode } from '../../translators/nodes/MultiLineNode.js';
import { CommentToken } from './CommentToken.js';
import { Token } from './Token.js';

export const Tokens = {
    Enum: {
        // Single character
        LINEBREAK: new Token('\n'),
        BLOCK_OPEN: new Token('{', MultiLineNode),
        BLOCK_CLOSE: new Token('}'),
        PARAM_OPEN: new Token('(', MultiLineNode),
        PARAM_CLOSE: new Token(')'),
        CONSTRAINT_OPEN: new Token('<', MultiLineNode),
        CONSTRAINT_CLOSE: new Token('>'),
        COMMENT: new CommentToken('#', '\n'),
        ASSIGN: new Token('='),
        SEPARATOR: new Token(','),
        ALIAS: new Token('@'),
    
        // Combined token
        DEFINE: new Token('define', MultiLineNode),
        INHERIT: new Token('inherit'),
        TYPE: new Token('is'),
        ARRAY: new Token('[]'),
        COMMENT_OPEN: new CommentToken('/*', '*/'),
        // COMMENT_CLOSE: new Token('*/')
    },
    list: []
};

Tokens.list = Object.values(Tokens.Enum);

// Tokens.Enum.BLOCK_OPEN.closeAt(Tokens.Enum.BLOCK_CLOSE);
// Tokens.Enum.PARAM_OPEN.closeAt(Tokens.Enum.PARAM_CLOSE);
// Tokens.Enum.CONSTRAINT_OPEN.closeAt(Tokens.Enum.CONSTRAINT_CLOSE);

// // TODO: Make comment IGNORE ALL tokens
// Tokens.Enum.COMMENT.closeAt(Tokens.Enum.LINEBREAK);

// Tokens.Enum.ASSIGN.closeAt(Tokens.Enum.LINEBREAK);
// Tokens.Enum.ALIAS.closeAt(Tokens.Enum.BLOCK_OPEN, Tokens.Enum.PARAM_OPEN, Tokens.Enum.INHERIT);
// Tokens.Enum.DEFINE.closeAt(Tokens.Enum.BLOCK_CLOSE, Tokens.Enum.PARAM_CLOSE);
// Tokens.Enum.INHERIT.closeAt(Tokens.Enum.BLOCK_OPEN, Tokens.Enum.PARAM_OPEN);
// Tokens.Enum.TYPE.closeAt(Tokens.Enum.SEPARATOR, Tokens.Enum.ASSIGN);
// Tokens.Enum.COMMENT_OPEN.closeAt(Tokens.Enum.COMMENT_CLOSE);