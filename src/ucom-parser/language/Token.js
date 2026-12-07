export class Token
{
    constructor(symbol)
    {
        this.symbol = symbol;

        this.closed_by = null;
        this.predict = null;
    }
}