"use strict";
// Regular functions
Object.defineProperty(exports, "__esModule", { value: true });
function addNumbers(a, b) {
    return a + b;
}
console.log(addNumbers(2, 6));
// function expression
const divide = function (a, b) {
    return a / b;
};
console.log(divide(8, 2));
// arrow functions
const multiply = (a, b) => {
    return a * b;
};
const multiply1 = (a, b) => a * b;
console.log(multiply(4, 2));
// optional parameters
function greet(username, greeting) {
    // return greeting + ' ' + username;
    // return `${greeting ? greeting : ''} ${username}`; // ternary operator
    return greeting ? `${greeting} ${username}` : `${username}`; // ternary operator
}
console.log(greet("Nikhil"));
// default parameters
function greet1(username, greeting = "Hi") {
    // return greeting + ' ' + username;
    return `${greeting} ${username}`; // ternary operator
}
console.log("Greet1: ", greet1("Nikhil", "Hey"));
function getLength1(value) {
    return value.length;
}
console.log(getLength1("hello"));
console.log(getLength1([1, 2, 3]));
// Rest parameters
function sum(...numbers) {
    // return numbers.reduce((total, num) => {
    //     return total + num;
    // }, 0);
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3, 4));
console.log(sum(5, 7, 3, 4, 10, 100));
function greet12(greeting, ...names) {
    names.forEach((name) => {
        console.log(`${greeting}, ${name}`);
    });
}
greet12("Hello", "Nikhil", "Code with Technyks", "Everyone");
