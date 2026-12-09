import { BaseRoom } from './dungeon-builder/rooms/BaseRoom.js';
import { Grid } from './dungeon-builder/grid/Grid.js';
import { DIRECTIONS } from './dungeon-builder/DirectionsEnum.js';
import { TestRenderer } from './dungeon-builder/renderer/TestRenderer.js';
import { CombinedRoom } from './dungeon-builder/rooms/CombinedRoom.js';

const CELL_SIZE = 20;
const START_X = Math.floor((1 / 2) * window.innerWidth / CELL_SIZE);
const START_Y = Math.floor((2 / 5) * window.innerHeight / CELL_SIZE);

const canvas = document.getElementById('canvas');

window.addEventListener('DOMContentLoaded', function()
{
    // Zone chargée, prête à être dessinée

    const grid = new Grid(
        CELL_SIZE,
        Math.floor(window.innerWidth / CELL_SIZE),
        Math.floor(window.innerHeight / CELL_SIZE)
    );

    const paint = grid.getPaintZone(canvas, TestRenderer);
    paint.keep_hitbox = true;
    // Commente pour enlever le mode pas-à-pas
    // paint.setExecutionMode(false);

    canvas.style.setProperty('--cell-size', CELL_SIZE + 'px');
    canvas.width = grid.width * CELL_SIZE;
    canvas.height = grid.height * CELL_SIZE;

    let main_room = new BaseRoom(3, 3, 'blue');
    let corridor = new BaseRoom(3, 1, 'grey');
    let boss_room = new BaseRoom(5, 5, 'yellow');

    let boss_context = grid.place(main_room, START_X, START_Y)
        .connect(corridor)
        .connect(boss_room)
    ;

    boss_context.connect(corridor, { room_direction: DIRECTIONS.TOP })
        .connect(new BaseRoom(3, 2, 'violet'), { room_direction: DIRECTIONS.LEFT, exit_side: DIRECTIONS.TOP })
        .connect(new BaseRoom(3, 3, 'green'), { exit_part: 0, enter_part: 0.9 })
        .connect(
            new CombinedRoom()
            .addRoom(new BaseRoom(1, 2), 1, 0)
            .addRoom(new BaseRoom(2, 1), 1, 0),
            { room_direction: DIRECTIONS.LEFT, exit_side: DIRECTIONS.TOP, enter_side: DIRECTIONS.BOTTOM }
        )
        .connect(
            new CombinedRoom()
            .addRoom(new BaseRoom(2, 1), 0, 0)
            .addRoom(new BaseRoom(1, 4), 1, 0),
            { room_direction: DIRECTIONS.LEFT, exit_side: DIRECTIONS.RIGHT, enter_side: DIRECTIONS.LEFT,
                enter_part: 0.4
            }
        )
    ;

    boss_context.connect(corridor, { room_direction: DIRECTIONS.BOTTOM })
        .connect(new BaseRoom(7, 7, 'blue'))
    ;

    boss_context.connect(main_room)
        .connect(new BaseRoom(9, 1, 'pink'))
        .connect(
            new CombinedRoom()
            .addRoom(new BaseRoom(2, 1), 0, 1)
            .addRoom(new BaseRoom(1, 2), 1, 0)
        )
    ;

    grid.draw(paint);
});