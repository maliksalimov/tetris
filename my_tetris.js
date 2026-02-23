const canvas = document.getElementById('canvas');
const context = canvas.getContext('2d');

const holdCanvas = document.getElementById('hold-canvas');
const holdContext = holdCanvas.getContext('2d');

const nextCanvas = document.getElementById('next-canvas');
const nextContext = nextCanvas.getContext('2d');

const BLOCK_SIZE = 30;
const SMALL_BLOCK = 20; // Hold və Next panelləri üçün kiçildilmiş ölçü
const COLUMNS = 10;
const TOTAL_ROWS = 40;
const VISIBLE_ROWS = 20;

canvas.width = BLOCK_SIZE * COLUMNS;
canvas.height = BLOCK_SIZE * VISIBLE_ROWS;
context.scale(BLOCK_SIZE, BLOCK_SIZE);

holdContext.scale(SMALL_BLOCK, SMALL_BLOCK);
nextContext.scale(SMALL_BLOCK, SMALL_BLOCK);

let score = 0;
let level = 1;
let lines = 0;

let pieceBag = [];
let heldPiece = null;
let canHold = true;

function updateScore() {
    document.getElementById('score-val').innerText = score;
    document.getElementById('level-val').innerText = level;
    document.getElementById('lines-val').innerText = lines;
}

canvas.width = BLOCK_SIZE * COLUMNS;
canvas.height = BLOCK_SIZE * VISIBLE_ROWS;

context.scale(BLOCK_SIZE, BLOCK_SIZE);

function createMatrix(width, height) {
    const matrix = [];
    while (height--) {
        matrix.push(new Array(width).fill(0));
    }
    return matrix;
}

const arena = createMatrix(COLUMNS, TOTAL_ROWS);

function drawMatrix(matrix, offset, ctx = context) {
    matrix.forEach((row, y) => {
        row.forEach((value, x) => {
            if (value !== 0) {
                ctx.fillStyle = colors[value];
                ctx.fillRect(x + offset.x, y + offset.y, 1, 1);
            }
        });
    });
}

const colors = [
    null,
    'purple',
    'yellow',
    'orange',
    'blue',
    'cyan',
    'green',
    'red'
];

const player = {
    pos: { x: 3, y: 0 },
    matrix: null,
    type: null
};

function updateUI() {
    holdContext.fillStyle = '#000';
    holdContext.fillRect(0, 0, holdCanvas.width, holdCanvas.height);
    
    if (heldPiece) {
        const matrix = createPiece(heldPiece);
        const offsetX = (5 - matrix[0].length) / 2;
        const offsetY = (5 - matrix.length) / 2;
        drawMatrix(matrix, { x: offsetX, y: offsetY }, holdContext);
    }

    nextContext.fillStyle = '#000';
    nextContext.fillRect(0, 0, nextCanvas.width, nextCanvas.height);
    
    const nextPiecesLimit = Math.min(6, pieceBag.length);
    for (let i = 0; i < nextPiecesLimit; i++) {
        const type = pieceBag[i];
        const matrix = createPiece(type);
        
        const offsetX = 1 + (i * 4); 
        const offsetY = (4 - matrix.length) / 2; 
        
        drawMatrix(matrix, { x: offsetX, y: offsetY }, nextContext);
    }
}

function draw  () {
    context.fillStyle = 'black';
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.save();
    context.translate(0, -20);
    drawMatrix(arena, { x: 0, y: 0 });
    
    if(player.matrix) {
        const ghostPos = getGhostPos();
        context.globalAlpha = 0.2;
        drawMatrix(player.matrix, ghostPos);
        context.globalAlpha = 1.0;

        drawMatrix(player.matrix, player.pos);
    }
    
    context.restore();
}

let dropCounter = 0;
let dropInterval = 1000;
let lastTime = 0;

function update(time = 0) {
    const deltaTime = time - lastTime;
    lastTime = time;

    dropCounter += deltaTime;
    if (dropCounter > dropInterval) {
        playerDrop();
        dropCounter = 0;
    }
    draw();
    requestAnimationFrame(update);
}

update();

function collide(arena, player) {
    const matrix = player.matrix;
    const offset = player.pos;
    for (let y = 0; y < matrix.length; ++y) {
        for (let x = 0; x < matrix[y].length; ++x) {
            if (matrix[y][x] !== 0 &&
                (arena[y + offset.y] &&
                 arena[y + offset.y][x + offset.x]) !== 0) {
                return true;
            }
        }
    }
    return false;
}

function playerMove(dir) {
    player.pos.x += dir;
    if (collide(arena, player)) {
        player.pos.x -= dir;
    }
}

function merge(arena, player) {
    player.matrix.forEach((row, y) => {
        row.forEach((value, x) => {
            if (value !== 0) {
                arena[y + player.pos.y][x + player.pos.x] = value;
            }
        });
    });
}

function createPiece(type) {
    if (type === 'T') {
        return [
            [0, 0, 0],
            [1, 1, 1],
            [0, 1, 0],
        ];
    } else if (type === 'O') {
        return [
            [2, 2],
            [2, 2],
        ];
    } else if (type === 'L') {
        return [
            [0, 3, 0],
            [0, 3, 0],
            [0, 3, 3],
        ];
    } else if (type === 'J') {
        return [
            [0, 4, 0],
            [0, 4, 0],
            [4, 4, 0],
        ];
    } else if (type === 'I') {
        return [
            [0, 5, 0, 0],
            [0, 5, 0, 0],
            [0, 5, 0, 0],
            [0, 5, 0, 0],
        ];
    } else if (type === 'S') {
        return [
            [0, 6, 6],
            [6, 6, 0],
            [0, 0, 0],
        ];
    } else if (type === 'Z') {
        return [
            [7, 7, 0],
            [0, 7, 7],
            [0, 0, 0],
        ];
    }
}

function playerReset() {
    
    if(pieceBag.length < 7){
        generateBag();
    }

    player.type = pieceBag.shift();
    player.matrix = createPiece(player.type);
    player.pos.y = 18;
    player.pos.x = Math.floor((arena[0].length - player.matrix[0].length) / 2);

    canHold = true;
    updateUI();

    if (collide(arena, player)) {
        arena.forEach(row => row.fill(0));
        score = 0;
        level = 1;
        lines = 0;
        dropInterval = 1000;
        heldPiece = null;
        updateScore();
        updateUI();
        playSound('sound-gameover');
    }
}

playerReset();

function playerDrop(){
    player.pos.y++;
    if (collide(arena, player)) {
        player.pos.y--;
        merge(arena, player);
        arenaSweep();
        playerReset();
    }
    dropCounter = 0;
}

function rotate(matrix, dir) {
    for (let y = 0; y < matrix.length; ++y) {
        for (let x = 0; x < y; ++x) {
            [
                matrix[x][y],
                matrix[y][x],
            ] = [
                matrix[y][x],
                matrix[x][y],
            ];
        }  
    }

    if (dir > 0) {
        matrix.forEach(row => row.reverse());
    } else {
        matrix.reverse();
    }
}

function playerRotate(dir) {
    const pos = player.pos.x;
    let offset = 1;
    rotate(player.matrix, dir);
    while (collide(arena, player)) {
        player.pos.x += offset;
        offset = -(offset + (offset > 0 ? 1 : -1));
        if (offset > player.matrix[0].length) {
            rotate(player.matrix, -dir);
            player.pos.x = pos;
            return;
        }
    }
}

function arenaSweep() {
    let linesCleared = 0;
    outer: for (let y = arena.length - 1; y >= 0; --y) {
        for (let x = 0; x < arena[y].length; ++x) {
            if (arena[y][x] === 0) {
                continue outer;
            }
        }
        const row = arena.splice(y, 1)[0].fill(0);
        arena.unshift(row);
        ++y;
        linesCleared ++;
    }
    
    if(linesCleared > 0) {
        lines += linesCleared;

        if(linesCleared === 1) {
            score += 100 * level;
        } else if(linesCleared === 2) {
            score += 300 * level;
        } else if(linesCleared === 3) {
            score += 500 * level;
        } else if(linesCleared === 4) {
            score += 800 * level;
        }

        playSound('sound-clear');

        level = Math.floor(lines / 5) + 1;
        dropInterval = 1000 * Math.pow(0.8, level - 1);
    }
    updateScore();
}

function playerHardDrop(){
    while(!collide(arena, player)) {
        player.pos.y++;
    }
    player.pos.y--;
    merge(arena, player);
    arenaSweep();
    playerReset();

    dropCounter = 0;
}

function getGhostPos(){
    const ghost = {
        matrix: player.matrix,
        pos: { x: player.pos.x, y: player.pos.y }
    };

    while(!collide(arena, ghost)) {
        ghost.pos.y++;
    }
    ghost.pos.y--;
    return ghost.pos;
}

function generateBag() {
    let pieces = ['I', 'L', 'J', 'O', 'T', 'S', 'Z'];

    for (let i = pieces.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
    }

    pieceBag.push(...pieces);
}

function playerHold() {
    if (!canHold) return;

    const currentType = player.type;

    if (heldPiece) {
        player.type = heldPiece;
        player.matrix = createPiece(player.type);
        player.pos.y = 18;
        player.pos.x = Math.floor((arena[0].length - player.matrix[0].length) / 2);
    } else {
        playerReset();
    }

    heldPiece = currentType;
    canHold = false;
    dropCounter = 0;
    updateUI();
}

function playSound(id){
    const sound = document.getElementById(id);
    if(sound) {
        sound.currentTime = 0;
        sound.play().catch(e =>{});
    }
}

let gameStarted = false;

document.addEventListener('keydown', event => {
    if (!gameStarted) {
        gameStarted = true;
        const bgMusic = document.getElementById('bg-music');
        if (bgMusic) {
            bgMusic.volume = 0.5;
            bgMusic.play().catch(e => console.log("Audio play failed:", e));
        }
    }
    
    if (event.key === 'ArrowLeft') {
        playerMove(-1);
        playSound('sound-move');
    } else if (event.key === 'ArrowRight') {
        playerMove(1);
        playSound('sound-move');
    } else if (event.key === 'ArrowDown') {
        playerDrop();
    } else if (event.key === 'ArrowUp' || event.key === 'x' || event.key === 'X') {
        playerRotate(1);
        playSound('sound-rotate');
    } else if (event.key === ' ' || event.key === 'Spacebar') {
        playerHardDrop();
        playSound('sound-drop');
    } else if (event.key === 'c' || event.key === 'C' || event.key === 'Shift') {
        playerHold();
    }
});

document.getElementById('btn-left').addEventListener('click', () => {
    playerMove(-1);
    playSound('sound-move');
});

document.getElementById('btn-right').addEventListener('click', () => {
    playerMove(1);
    playSound('sound-move');
});

document.getElementById('btn-down').addEventListener('click', () => {
    playerDrop();
});

document.getElementById('btn-rotate').addEventListener('click', () => {
    playerRotate(1);
    playSound('sound-rotate');
});

document.getElementById('btn-drop').addEventListener('click', () => {
    playerHardDrop();
    playSound('sound-drop');
});

document.getElementById('btn-hold').addEventListener('click', () => {
    playerHold();
});