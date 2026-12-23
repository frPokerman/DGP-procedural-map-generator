export class Slot
{
    match(token)
    {
        return false;
    }

    map(token)
    {
        return this.match(token) ? token : null;
    }
}