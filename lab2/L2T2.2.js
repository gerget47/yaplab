const countries = ["USA", "China", "India", "Brazil"];
const population = [331002651, 1444216107, 1380004385, 212559417];

// Implementation 1: Using a for loop with a counter
function printCountryPopulation1() {
    for (let i = 0; i < countries.length; i++) {
        console.log(`${countries[i]} - Population: ${population[i]}`);
    }
}

// Implementation 2: Using a for-in loop
function printCountryPopulation2() {
    for (let countryIndex in countries) {
        console.log(`${countries[countryIndex]} - Population: ${population[countryIndex]}`);
    }
}

console.log("Using for loop with a counter:");
printCountryPopulation1();
console.log("\nUsing for-in loop:");
printCountryPopulation2();
