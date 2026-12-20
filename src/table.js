function generateTable(primes){

    const largest = Math.max(...primes);
    const width = (largest * largest).toString().length;

    let table = "| " + " ".repeat(width) + " | ";

    for(const prime of primes){
        table += prime.toString().padStart(width) + " | "
    }

    table += "\n"

    for(let i = 0; i < primes.length; i++){
        table += "| " + primes[i].toString().padStart(width) + " | ";

        for(let j = 0; j < primes.length; j++){
            table += (primes[i] * primes[j]).toString().padStart(width) + " | ";
        }

        table += "\n"
    }

    return table;
}

module.exports = { generateTable };