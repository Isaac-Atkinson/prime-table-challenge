const { test } = require("node:test");
const assert = require("node:assert/strict");
const { generatePrimes } = require("../src/primes");

test("The first prime returned when n = 1", () => {
    const result = generatePrimes(1);

    const correct = [2];

    assert.deepEqual(result, correct);
});

test("The first two primes returned when n = 2", () => {
    const result = generatePrimes(2);

    const correct = [2, 3];

    assert.deepEqual(result, correct);
});

test("The first three primes returned when n = 3", () => {
    const result = generatePrimes(3);

    const correct = [2, 3, 5];

    assert.deepEqual(result, correct);
});

test("The first ten primes returned when n = 10", () => {
    const result = generatePrimes(10);

    const correct = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];

    assert.deepEqual(result, correct);
});


test("The correct primes returned when n = 100", () => {
    const result = generatePrimes(100);

    const hundreth = 541;

    assert.equal(result[99], hundreth);
    assert.equal(result.length, 100);

    
});