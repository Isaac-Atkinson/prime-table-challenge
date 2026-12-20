// Generates the first n prime numbers
function generatePrimes(n){

    const primes = [2]

    let curr = 3;

    while (primes.length < n) {
        const sqroot = Math.sqrt(curr)

        let is_prime = true;

        for(let i = 0; i < primes.length; i++){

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