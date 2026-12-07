export class Token
{
    constructor(symbol)
    {
        this.symbol = symbol;
        this.is_combined = symbol.length > 1;

        this.closed_by = null;
        this.predict = null;
    }
}