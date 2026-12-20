const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculateTableValues, formatTable } = require("../src/table.js");

test("The correct products are calculated for one prime", () => {
    const result = calculateTableValues([2]);

    const correct = [
        [4]
    ]

    assert.deepEqual(result, correct);
});

test("The correct products are calculated for two primes", () => {
    const result = calculateTableValues([2, 3]);

    const correct = [
        [4, 6],
        [6, 9]
    ]

    assert.deepEqual(result, correct);
});

test("The correct products are calculated for three primes", () => {
    const result = calculateTableValues([2, 3, 5]);

    const correct = [
        [4, 6, 10],
        [6, 9, 15],
        [10, 15, 25]
    ]

    assert.deepEqual(result, correct);
});

test("The correct products are calculated for ten primes", () => {
    const result = calculateTableValues([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);

    const largest = 841;

    assert.equal(result[9][9], largest);
    assert.equal(result.length, 10);
    assert.equal(result[0].length, 10);
});

test("Formats a table correctly for one prime", () => {
    const primes = [2];
    const values = [[4]];

    const correct =
        "|   | 2 | \n" +
        "| 2 | 4 | \n";

    assert.equal(formatTable(values, primes), correct);
});

test("Formats a table correctly for three primes", () => {
    const primes = [2, 3, 5];
    const values = [
        [4, 6, 10],
        [6, 9, 15],
        [10, 15, 25]
    ];

    const correct =
        "|    |  2 |  3 |  5 | \n" +
        "|  2 |  4 |  6 | 10 | \n" +
        "|  3 |  6 |  9 | 15 | \n" +
        "|  5 | 10 | 15 | 25 | \n";

    assert.equal(formatTable(values, primes), correct);
});