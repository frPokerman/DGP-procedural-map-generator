import { Context } from './Context.js';

export class GridContext extends Context
{
    constructor(cell_size, ...args)
    {
        super(...args);
        this.cell_size = cell_size;
    }
}