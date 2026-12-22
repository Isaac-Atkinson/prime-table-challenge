// Generates the first n prime numbers
// Returns an array of the first n prime numbers
function generatePrimes(n){

    const primes = [2]

    let curr = 3;

    // Loop through each number and check if it is prime until n primes found.
    while (primes.length < n) {
        const sqroot = Math.sqrt(curr)

        let is_prime = true;

        // For each prime already discoverd, check if the current
        // number is divisible by that prime.
        for(let i = 0; i < primes.length; i++){

            // Ignore primes larger than the square root of the current number
            if(primes[i] > sqroot){
                break;
            }

            if(curr % primes[i] == 0){
                is_prime = false;
                break;
            }
        }

        if(is_prime){
            primes.push(curr);
        } 

        curr += 2; //Skip even numbers
    }

    return primes;
}

module.exports = { generatePrimes };