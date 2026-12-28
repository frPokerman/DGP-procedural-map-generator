import { BaseRoom } from './dungeon-builder/rooms/BaseRoom.js';
import { Grid } from './dungeon-builder/grid/Grid.js';
import { MarginRoom } from './dungeon-builder/rooms/MarginRoom.js';
import { DIRECTIONS } from './dungeon-builder/DirectionsEnum.js';
import { TestRender } from './dungeon-builder/render/TestRender.js';

import { LiveServerDiscoverer } from './discoverers/LiveServerDiscoverer.js';
import { UComTranslator } from './ucom-parser/translators/UComTranslator.js';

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

    const paint = grid.getPaintZone(canvas, TestRender);
    paint.setExecutionMode(false);
    paint.keep_hitbox = true;

    canvas.style.setProperty('--cell-size', CELL_SIZE + 'px');
    canvas.width = grid.width * CELL_SIZE;
    canvas.height = grid.height * CELL_SIZE;

    let main_room = new BaseRoom(3, 3, 'blue');
    let corridor = new MarginRoom(3, 3, 'grey').setMargins(0, 1);
    let boss_room = new BaseRoom(5, 5, 'yellow');

    let boss_context = grid.place(main_room, START_X, START_Y)
        .connect(corridor)
        .connect(boss_room)
    ;

    boss_context.connect(corridor, { room_direction: DIRECTIONS.TOP })
        .connect(new BaseRoom(3, 2, 'violet'), { room_direction: DIRECTIONS.LEFT, exit_side: DIRECTIONS.TOP })
        .connect(new BaseRoom(3, 3, 'green'), { exit_part: 0, enter_part: 0.9 })
    ;

    boss_context.connect(corridor, { room_direction: DIRECTIONS.BOTTOM });

    grid.draw(paint);
});

const discoverer = new LiveServerDiscoverer('/assets/');
const translator = new UComTranslator();

await discoverer.discover();
console.log(discoverer.toString());

translator.translate(discoverer.flatten()[3]).then((file) => {
    console.log(file);
    console.log(file.node.toString());
});