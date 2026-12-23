export class TextSlot
{
    match(token)
    {
        return token.is_raw_text;
    }

    map(token)
    {
        return this.match(token) ? token : null;
    }
}