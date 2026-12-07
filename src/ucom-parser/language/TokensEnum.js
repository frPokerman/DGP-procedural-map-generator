import { Token } from './Token.js';

export const Tokens = {
    Enum: {
        // Single character
        LINEBREAK: new Token('\n'),
        BLOCK_OPEN: new Token('{'),
        BLOCK_CLOSE: new Token('}'),
        PARAM_OPEN: new Token('('),
        PARAM_CLOSE: new Token(')'),
        CONSTRAINT_OPEN: new Token('<'),
        CONSTRAINT_CLOSE: new Token('>'),
        COMMENT: new Token('#'),
        ASSIGN: new Token('='),
        SEPARATOR: new Token(','),
        ALIAS: new Token('@'),
    
        // Combined token
        DEFINE: new Token('define'),
        INHERIT: new Token('inherit'),
        TYPE: new Token('is'),
        ARRAY: new Token('[]'),
        COMMENT_OPEN: new Token('/*'),
        COMMENT_CLOSE: new Token('*/')
    }
};

Tokens.list = Object.values(Tokens.Enum);

/*
    // TokensEnum.LINEBREAK
    TokensEnum.BLOCK_OPEN.closed_by = TokensEnum.BLOCK_CLOSE;
    TokensEnum.PARAM_OPEN.closed_by = TokensEnum.PARAM_CLOSE;
    TokensEnum.CONSTRAINT_OPEN.closed_by = TokensEnum.CONSTRAINT_CLOSE;
    TokensEnum.COMMENT.closed_by = TokensEnum.LINEBREAK;
    TokensEnum.ASSIGN.closed_by = TokensEnum.LINEBREAK;
    TokensEnum.SEPARATOR.closed_by = TokensEnum.SEPARATOR;
    // TokensEnum.ALIAS
    TokensEnum.DEFINE.closed_by = TokensEnum.LINEBREAK;
    // TokensEnum.INHERIT
    // TokensEnum.ARRAY
    TokensEnum.COMMENT_OPEN.closed_by = TokensEnum.COMMENT_CLOSE;
*/