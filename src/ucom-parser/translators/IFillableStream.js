export class IFillableStream
{
    constructor()
    {
        this.data = '';
    }

    fill(data, overwrite = false)
    {
        if (overwrite)
        {
            this.data = data.trim();
        }
        else
        {
            this.data += data.trim();
        }
    }
}