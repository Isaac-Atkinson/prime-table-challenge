const { generatePrimes } = require("./primes");
const { generateTable } = require("./table");


const n = Number(process.argv[2]);

validateInput(n);

const primes = generatePrimes(n);
const table = generateTable(primes);

console.log(table);



function validateInput(n){
    if (process.argv[2] === undefined) {
        console.error("Please provide an argument");
        process.exit(1);
    }

    if(!Number.isInteger(n) || n < 1){
        console.error("Number must be a whole number greater than 0")
        process.exit(1);
    }
}