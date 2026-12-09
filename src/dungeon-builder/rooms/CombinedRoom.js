import { BaseRoom } from './BaseRoom.js';
import { RoomContext } from '../contexts/RoomContext.js';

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
    /**
     * Creates a room from multiple rooms.
     * @param {CombinedItem[]} rooms The rooms to combine
     */
    constructor(rooms = [])
    {
        super(0, 0);

        /**
         * The rooms that composes this combined room.
         * @type {CombinedItem[]}
         */
        this.rooms = [];
        rooms.forEach((item) => this.addItem(item));
    }

    /**
     * Adds an item to the combined room.
     * @param {CombinedItem} item The item to add
     * @returns {CombinedRoom} The combined room, for chaining
     */
    addItem(item)
    {
        if (item.room.width + item.rx > this.width) this.width = item.room.width + item.rx;
        if (item.room.height + item.ry > this.height) this.height = item.room.height + item.ry;

        this.rooms.push(item);

        return this;
    }

    /**
     * Adds a room to the combined room.
     * @param {BaseRoom} room The room to add
     * @param {number} rx The x-coordinate of the room, relative to the combined room's top-left corner
     * @param {number} ry The y-coordinate of the room, relative to the combined room's top-left corner
     * @returns {CombinedRoom} The combined room, for chaining
     */
    addRoom(room, rx, ry)
    {
        return this.addItem({ room, rx, ry });
    }

    draw(paint, context)
    {
        this.rooms.forEach(function(item)
        {
            item.room.draw(paint, new RoomContext(
                item.room, context.dir
            ).setPosition(context.x + item.rx, context.y + item.ry))
        });
    }
}