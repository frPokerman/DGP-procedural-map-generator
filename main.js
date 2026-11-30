import { BaseRoom } from './dungeon-builder/rooms/BaseRoom.js';
import { Grid } from './dungeon-builder/grid/Grid.js';
import { MarginRoom } from './dungeon-builder/rooms/MarginRoom.js';
import { DIRECTIONS } from './dungeon-builder/DirectionsEnum.js';
import { TestRender } from './dungeon-builder/render/TestRender.js';
import { RoomContext } from './dungeon-builder/contexts/RoomContext.js';

const CELL_SIZE = 20;
const START_X = Math.floor(window.innerWidth / CELL_SIZE / 2); // 54
const START_Y = Math.floor(window.innerHeight / CELL_SIZE * (2/5)); // 26

const canvas = document.getElementById('canvas');

// TODO: Salle de boss, qu'une seule sortie

window.addEventListener('DOMContentLoaded', function()
{
    // Zone chargée, prête à être dessinée

    // const grid = new Grid(128, 72, CELL_SIZE);

    // const paint = grid.getPaintZone(canvas, TestRender);
    const paint = new TestRender(canvas, CELL_SIZE);
    paint.setExecutionMode(false);
    paint.keep_hitbox = true;

    canvas.style.setProperty('--cell-size', CELL_SIZE + 'px');
    canvas.width = window.innerWidth; // grid.width * CELL_SIZE;
    canvas.height = window.innerHeight; // grid.height * CELL_SIZE;

    let main_room = new BaseRoom(3, 3, 'blue');
    let main_context = new RoomContext(main_room);

    let corridor = new MarginRoom(3, 3, 'grey').setMargins(0, 1);
    let boss_room = new BaseRoom(5, 5, 'yellow');

    let features = [];
    let l = () => features[features.length - 1];
    let add = (r, rd, p1, od1, p2, od2) => features.push(
        l().createOpening(p1, od1).connect(r.open(rd, p2, od2))
    );

    features.push(
        main_context.setPosition(START_X, START_Y)
    );

    add(corridor, DIRECTIONS.RIGHT, 0.5, DIRECTIONS.RIGHT, 0.5, DIRECTIONS.LEFT);
    add(boss_room, DIRECTIONS.RIGHT, 0.5, DIRECTIONS.RIGHT, 0.5, DIRECTIONS.LEFT);
    add(corridor, DIRECTIONS.TOP, 0.5, DIRECTIONS.TOP, 0.5, DIRECTIONS.BOTTOM);
    add(new BaseRoom(3, 2, 'violet'), DIRECTIONS.LEFT, 0.5, DIRECTIONS.TOP, 0.5, DIRECTIONS.BOTTOM);
    add(new BaseRoom(3, 3, 'green'), DIRECTIONS.LEFT, 0, DIRECTIONS.LEFT, 0.9, DIRECTIONS.RIGHT);

    features.push(
        features[2].createOpening(0.5, DIRECTIONS.BOTTOM)
        .connect(corridor.open(DIRECTIONS.BOTTOM, 0.5, DIRECTIONS.TOP))
    );

    let ldir = DIRECTIONS.BOTTOM;
    let r = (a, b) => Math.floor(Math.random() * (b - a) + a);
    let colors = [
        'red', 'yellow', 'blue', 'green', 'violet'
    ];
    for (let i = 0; i < 500; i++)
    {
        let cdir = r(0, 4);
        if (cdir == ldir) cdir = (cdir + 1) % 4
        add(
            new BaseRoom(
                // r(2, 5), r(2, 5), colors[r(0, 5)]
                3, 3, colors[r(0, 5)]
            ),
            cdir,
            r(0, 10) / 10, ldir,
            r(0, 10) / 10, DIRECTIONS.invert(ldir)
        );
        ldir = cdir;
    }

    for (let feature of features)
    {
        paint.preProcessFeature(feature);
    }
});