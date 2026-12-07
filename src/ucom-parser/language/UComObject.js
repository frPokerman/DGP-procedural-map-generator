export class UComObject
{
    constructor(identifier, data, parent_object)
    {
        // Name that refers to this object
        this.symbol = '';
        // Name of the file
        this.name = '';
        
        if (identifier.includes('@'))
        {
            [ this.name, this.symbol ] = identifier.split('@', 2);
        }
        else
        {
            this.symbol = this.name = identifier;
        }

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