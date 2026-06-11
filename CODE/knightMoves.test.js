import { knightMovesR, knightMovesI, validateInput, getNeighbors, logPath } from "./knightMoves";

describe('Helper functions', () => {
    test('Validate input', () => {
        const start = [1,1];
        const end = [0,7];
        const actual = validateInput(start, end);
        const expected = true;
        expect(actual).toBe(expected);
    });
    test('Get neighbors', () => {
        const position = [0,0];
        const actual = getNeighbors(position);
        const expected = [[1, 2], [2, 1]];
        expect(actual).toEqual(expected);
    });
});
describe('Get path from start to end.', () => {
    describe('Iterative', () => {
        test('When start and End are equal.', () => {
            const start = [0, 0];
            const end = [0 ,0];
            const actual = knightMovesI(start, end);
            const expected = [[0, 0]];
            expect(actual).toEqual(expected);
        });
        test('When end is one step away.', () => {
            const start = [0, 0];
            const end = [1, 2];
            const actual = knightMovesI(start, end);
            const expected = [[0, 0], [1, 2]];
            expect(actual).toEqual(expected);
        });
        test('When end is two steps away.', () => {
            const start = [0, 0];
            const end = [4, 2];
            const actual = knightMovesI(start, end);
            const expected = [[0, 0], [2, 1], [4, 2]];
            expect(actual).toEqual(expected);
        });
        test('When end is four steps away.', () => {
            const start = [0, 0];
            const end = [1, 1];
            const actual = knightMovesI(start, end);
            const expected = [[0, 0], [1, 2], [0, 4], [2, 3], [1, 1]];
            expect(actual).toEqual(expected);
        });
        test('Furthest distance.', () => {
            const start = [0, 0];
            const end = [7, 7];
            const actual = knightMovesI(start, end);
            const expected = [
                [0, 0], [1, 2],
                [0, 4], [1, 6],
                [3, 5], [5, 6],
                [7, 7]
            ];
            expect(actual).toEqual(expected);
        });
    });
    describe('Recursive', () => {
        test('When start and End are equal.', () => {
            const start = [0, 0];
            const end = [0 ,0];
            const actual = knightMovesR(start, end);
            const expected = [[0, 0]];
            logPath(actual);
            expect(actual).toEqual(expected);
        });
        test('When end is one step away.', () => {
            const start = [0, 0];
            const end = [1, 2];
            const actual = knightMovesR(start, end);
            const expected = [[0, 0], [1, 2]];
            logPath(actual);
            expect(actual).toEqual(expected);
        });
        test('When end is two steps away.', () => {
            const start = [0, 0];
            const end = [4, 2];
            const actual = knightMovesR(start, end);
            const expected = [[0, 0], [2, 1], [4, 2]];
            expect(actual).toEqual(expected);
        });
        test('When end is four steps away.', () => {
            const start = [0, 0];
            const end = [1, 1];
            const actual = knightMovesR(start, end);
            const expected = [[0, 0], [1, 2], [0, 4], [2, 3], [1, 1]];
            expect(actual).toEqual(expected);
        });
        test('Furthest distance.', () => {
            const start = [0, 0];
            const end = [7, 7];
            const actual = knightMovesR(start, end);
            const expected = [
                [0, 0], [1, 2],
                [0, 4], [1, 6],
                [3, 5], [5, 6],
                [7, 7]
            ];
            logPath(actual);
            expect(actual).toEqual(expected);
        });
    });
});