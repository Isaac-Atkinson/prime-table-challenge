function generateTable(primes){

    return formatTable(calculateTableValues(primes), primes)
}

// Generates a multiplication table of primes
// Does not include the primes headers
function calculateTableValues(primes){
    const mul_table = Array.from({ length: primes.length},
        () => Array(primes.length).fill(0));
    
    // Calculate table values
    for(let i = 0; i < primes.length; i++){
        for(let j = 0; j < primes.length; j++){
            mul_table[i][j] = (primes[i] * primes[j]);
        }
    }

    return mul_table;
}

// Returns a string of the formatted multiplication table
function formatTable(mul_table, primes) {

    const largest = primes[primes.length - 1];
    const width = (largest * largest).toString().length;

    let table = "| " + " ".repeat(width) + " | ";

    for(const prime of primes){
        table += prime.toString().padStart(width) + " | "
    }

    table += "\n"

    for(let i = 0; i < primes.length; i++){
        table += "| " + primes[i].toString().padStart(width) + " | ";

        for(let j = 0; j < primes.length; j++){
            table += mul_table[i][j].toString().padStart(width) + " | ";
        }

        table += "\n"
    }

    return table;
}

module.exports = {
    generateTable,
    calculateTableValues,
    formatTable
};