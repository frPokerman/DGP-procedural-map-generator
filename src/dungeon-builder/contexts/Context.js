import { DIRECTIONS } from '../DirectionsEnum.js';

export class Context
{
    constructor(x, y, dir = DIRECTIONS.DEFAULT)
    {
        this.x = x;
        this.y = y;
        this.dir = dir;
    }
}