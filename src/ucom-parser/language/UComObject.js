export class UComObject
{
    constructor(symbol, name, data, parent_object)
    {
        // Name that refers to this object
        this.symbol = symbol;
        // Name of the file
        this.name = name;

        this.keys = Object.keys(data);
        this.properties = data;

        this.parent_object = parent_object;
        this.object_path = this.symbol;
        if (parent_object !== null)
        {
            this.object_path = parent_object.object_path + this.symbol;
        }
    }

    get(key, default_value)
    {
        return this.keys.includes(key)
            ? this.properties[key]
            : default_value;
    }
}