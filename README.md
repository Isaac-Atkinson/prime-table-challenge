# prime-table-challenge

## How to run

From the project directory:

```
npm start -- 3
```
Runs the program with N = 3.

### running tests

```
npm test
```

## What I am pleased with

- **Tests:** 18 tests covering input validation, prime generation, multiplication table generation and correct table formatting give me a high confidence in the correctness of the program.

- **Efficient and readable algorithm:** The prime algorithm checks divisibility only against previously discovered primes up to the square root of each candidate, while skipping even numbers. This makes it reasonably efficient while keeping it simple and easy to understand. It can handle large numbers such as n = 100.

- **Maintainability:** The code is split into small functions each with one responsibility making it easy to read and maintain. A different prime algorithm could easily be substituted in without changing the rest of the program.

## Improvements if I had more time

- **Integration tests:** Integration tests checking the program runs correctly from start to finish in a terminal on top of existing unit tests that check individual functions.

- **More efficient algorithm:** Investigate implementing a more efficient sieve algorithm to improve performance especially for large numbers of primes.

- **Interactive input:** Allow users to enter multiple values during a single session instead of restarting the application each time.

