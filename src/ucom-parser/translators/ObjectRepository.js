export class ObjectRepository
{
    constructor()
    {
        this.objects = {};
    }

    add(object)
    {
        return this.objects[object.symbol] = object;
    }
    
    get(symbol)
    {
        return this.objects[symbol];
    }

    list()
    {
        return Object.keys(this.objects);
    }
}