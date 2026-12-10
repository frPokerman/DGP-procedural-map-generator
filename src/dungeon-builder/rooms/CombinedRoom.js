import { RoomContext } from '../contexts/RoomContext.js';
import { BaseRoom } from './BaseRoom.js';

/**
 * @typedef {Object} CombinedItem The item that composes a combined room
 * @property {BaseRoom} room A room that composes a combined room
 * @property {number} rx The x-coordinate of the room, relative to the combined room's top-left corner
 * @property {number} ry The y-coordinate of the room, relative to the combined room's top-left corner
 * @memberof CombinedRoom
 */

/**
 * A room that combines multiple rooms into one.
 * @extends BaseRoom
 * @namespace
 */
export class CombinedRoom extends BaseRoom
{
    addRoom(room, rx, ry)
    {
        /*if(rx > this.width)
        {
            this.width = rx + room.width;
        }
        if(ry > this.height)
        {
            this.height = ry + room.height;
        }*/
        
        this.Rooms.push
        ({
            room, rx, ry
        });
        return this;
    }

    constructor()
    {
        super (0, 0);
        this.Rooms = [];
    }
    
    draw(paint, context)
    {
        this.Rooms.forEach(function(Item)
        {
            Item.room.draw(paint, new RoomContext(Item.room, context.dir).setPosition(context.x + Item.rx, context.y + Item.ry))
        })
    }
}