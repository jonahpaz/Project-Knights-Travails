export function knightMovesI(start, end) {
    validateInput(start, end);
    const path = [];
    const memo = [[], [], [], [], [], [], [], []];
    const startNode = {position: start, start: null};
    memo[start[0]][start[1]] = startNode;
    const queue = [];
    return knightMovesAuxI(start, end, memo, queue);
}
function knightMovesAuxI(start, end, memo, queue) {
    while (!areTheSamePosition(start, end)) {
        let neighbors = getNeighbors(start);
        for (const neighbor of neighbors) {
            let isAlreadyCounted = memo[neighbor[0]][neighbor[1]];
            if (isAlreadyCounted) continue;
            let startNode = memo[start[0]][start[1]];
            let neighborNode = {position: neighbor, start: startNode};
            memo[neighbor[0]][neighbor[1]] = neighborNode;
            queue.push(neighbor);
        }
        start = queue.shift();
    }
    let step =  memo[end[0]][end[1]];
    const path = [step.position];
    while (step.start !== null) {
        step = step.start;
        path.push(step.position);
    }
    path.reverse();
    return path;
}

export function knightMovesR(start, end) {
    validateInput(start, end);
    const memo = [[], [], [], [], [], [], [], []];
    const startNode = {position: start, start: null};
    memo[start[0]][start[1]] = startNode;
    const queue = [];
    const endNode = branchPaths(start, end, memo, queue);
    const path = getPath(endNode);
    return path;
}
function branchPaths(start, end, memo, queue) {
    if (areTheSamePosition(start, end)) return memo[end[0]][end[1]];
    const neighbors = getNeighbors(start);
    for (const neighbor of neighbors) {
        let isAlreadyCounted = memo[neighbor[0]][neighbor[1]];
        if (isAlreadyCounted) continue;
        let startNode = memo[start[0]][start[1]];
        let neighborNode = {position: neighbor, start: startNode};
        memo[neighbor[0]][neighbor[1]] = neighborNode;
        queue.push(neighbor);
    }
    const newStart = queue.shift();
    return branchPaths(newStart, end, memo, queue);
}
function getPath(step, path = []) {
    path.push(step.position);
    if (step.start === null) return path.reverse();
    const priorStep = step.start;
    return getPath(priorStep, path);
}

function areTheSamePosition(pos1, pos2) {
    if (pos1[0] === pos2[0] && pos1[1] === pos2[1]) return true;
    return false;
}
export function getNeighbors(pos) {
    const modifiers = [
        [-2, -1], [-2, 1], 
        [-1, -2], [-1, 2], 
        [1, -2], [1, 2], 
        [2, -1], [2, 1],
    ];
    const neighbors = [];
    for (const mod of modifiers) {
        let row = mod[0] + pos[0];
        let column = mod[1] + pos[1];
        if (row < 0 || row > 7) continue;
        if (column < 0 || column > 7) continue;
        neighbors.push([row, column]);
    }
    return neighbors;
}
export function validateInput(start, end) {
    let message = 'The input should be two arrays of length two.';
    if (!(start instanceof Array) || !(end instanceof Array)) 
        throw new TypeError(message);
    const axisValues = [...start, ...end];

    if (axisValues.length !== 4) throw new TypeError(message);

    message = 'The arrays should contain integers between 0 inclusive and 7 inclusive.';
    axisValues.forEach(value => {
        if (!Number.isInteger(value)) throw new TypeError(message);
        if (value < 0 || value > 7) throw new RangeError(message);
    });
    return true;
}
export function logPath(path) {
    let message;
    if (path.length === 1) message = 'You did not move at all.';
    else message = `You made it in ${path.length} moves!`;
    message += ` Here is your path:\n${JSON.stringify(path)}`;
    console.log(message);
}