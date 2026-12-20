const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");

const main = path.join(__dirname, "../src/main.js");

test("Negative numbers are rejected", () => {
    const result = spawnSync(process.execPath, [main, "-1"], {
        encoding: "utf8"
    });

    assert.equal(result.status, 1);
    assert.match(result.stderr, /Number must be a whole number greater than 0/);
});

test("Zero is rejected", () => {
    const result = spawnSync(process.execPath, [main, "0"], {
        encoding: "utf8"
    });

    assert.equal(result.status, 1);
    assert.match(result.stderr, /Number must be a whole number greater than 0/);
});

test("One is accepted", () => {
    const result = spawnSync(process.execPath, [main, "1"], {
        encoding: "utf8"
    });

    assert.equal(result.status, 0);
    assert.equal(result.stderr, "");
});

test("A whole number greater than one is accepted", () => {
    const result = spawnSync(process.execPath, [main, "5"], {
        encoding: "utf8"
    });

    assert.equal(result.status, 0);
    assert.equal(result.stderr, "");
});

test("Decimal numbers are rejected", () => {
    const result = spawnSync(process.execPath, [main, "1.5"], {
        encoding: "utf8"
    });

    assert.equal(result.status, 1);
    assert.match(result.stderr, /Number must be a whole number greater than 0/);
});

test("Non numbers are rejected", () => {
    const result = spawnSync(process.execPath, [main, "abc"], {
        encoding: "utf8"
    });

    assert.equal(result.status, 1);
    assert.match(result.stderr, /Number must be a whole number greater than 0/);
});

test("No input is rejected", () => {
    const result = spawnSync(process.execPath, [main], {
        encoding: "utf8"
    });

    assert.equal(result.status, 1);
    assert.match(result.stderr, /Please provide an argument/);
});