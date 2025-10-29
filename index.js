const name ="World";
console.log(`Hello, ${name}!`);

function greet(person) {
    return `Hello, ${person}!`;
}

module.exports = { greet };     

const age =22;
console.log(`You are ${age} years old.`);

function add(a, b) {
    return a + b;
}

module.exports.add = add;   

let city ="New York";
console.log(`Welcome to ${city}.`);