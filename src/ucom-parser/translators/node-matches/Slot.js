export class Slot
{
    constructor(...tokens)
    {
        this.tokens = tokens;
    }

    match(token)
    {
        return this.tokens.includes(token);
    }

    map(token)
    {
        return this.match(token) ? token : null;
    }
}