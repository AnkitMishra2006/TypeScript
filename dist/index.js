"use strict";
// let a1: number = 1;
// a1 = 10;
Object.defineProperty(exports, "__esModule", { value: true });
// function add1(a: number, b: number): number {
//     return a + b; // type checking
// }
// const y = add1(1, a1);
// console.log(y);
// a1 = y;
// console.log(a1);
// Basic types
let num = 1234_564_5646;
let num1 = 12344354355464566456636666456345655436n;
console.log("num: ", num);
console.log("num1: ", num1);
let character = "Code with Technyks";
let isAvailable = true;
let val = null;
// let user;
// console.log(user); // undefined
// object
let obj = {
    name: "Abc",
    age: 10,
};
obj = { ...obj, age: 44, name: "abc1" };
console.log(obj);
// any type
let numVal;
numVal = 1;
numVal = "a";
function testAnyType(val) {
    console.log(val);
}
// Arrays
let numArray = [1, 2, 3, 4];
let charArray = ["a", "b"];
// charArray.forEach(val => val.includes('a'));
// numArray.forEach(val => val.toFixed(2));
// tuples
let arr = [1, "Alice"];
let coordinates3D = [10, 20, 30]; // (x, y, z) axis
// localhost:4200?name=Technyks&phone=1234567890
let userData = ["Technyks", 1234567890];
let response = [200, "Success"]; // http-response
//response.push(0); // drawback of tuple in ts
// console.log('response: ', response);
// enum
// PascalCase
var Color;
(function (Color) {
    // APP_NAME = 'my_app_name',
    Color["Red"] = "red";
    Color["Green"] = "green";
    Color["Blue"] = "blue";
})(Color || (Color = {}));
console.log(Color.Blue);
let color = Color.Green;
console.log(color);
// const Small = 1;
// const Medium = 2;
// const Large = 3;
// let size = Medium;
// enum Size {
//     Small = 1,
//     Medium,
//     Large
// }
var Size;
(function (Size) {
    Size[Size["Small"] = 1] = "Small";
    Size[Size["Medium"] = 2] = "Medium";
    Size[Size["Large"] = 3] = "Large";
})(Size || (Size = {}));
let size = Size.Large;
console.log("size: ", size);
// unknown type
let notSure = "a";
if (typeof notSure === "number") {
    notSure.toFixed(2);
}
else if (typeof notSure === "string") {
    notSure.length;
}
// never type
function infiniteLoop() {
    while (true) {
        // do something endlessly
        console.log(1);
    }
}
function throwError(message) {
    throw new Error(message);
}
// throwError('Something weng wrong');
// void type
function logMessage(message) {
    console.log(message);
    // return undefined;
}
// type inference
let username = "Nikhil"; // typescript infers the type as string
// type assertions
let someValue = "Hello world";
let strLength = someValue.length;
console.log(strLength);
// union types
let id; // id can either be string or a number
id = "abc";
id = 101;
// id = true;
function printId(id) {
    console.log(`id: ${id}`); // 'id: ' + id
}
printId("abc");
printId(101);
// type narrowing
function printIdFn(id) {
    if (typeof id === "string") {
        console.log("id is a string: ", id.toUpperCase());
    }
    else {
        console.log(`id is a number: ${id}`); // 'id: ' + id
    }
}
// printIdFn('xyz');
printIdFn(1);
// function greet() {
//     console.log('Hi');
// }
let person = {
    name: "abc",
    age: 10,
    greet() {
        console.log("Hi");
    },
    // greet
};
person.greet();
const add = (x, y) => x + y;
const subtract = (x, y) => x - y;
console.log("add 2 numbers: ", add(1, 2));
console.log("subtract 2 numbers: ", subtract(5, 4));
let userId = "abc";
let person1 = {
    name: "abc",
    age: 12,
};
console.log(person1.name);
let userId1 = "abc";
let orderId = 101;
let myCustomer = {
    name: "X",
    // phone: 122314345,
    address: "abc",
};
let myCar = {
    make: "TATA",
    // model: 'TATA PUNCH',
    // isElectric: true
};
let add1 = (x, y) => x + y;
console.log(add1(2, 2));
let userStatus = "active";
let tree = {
    value: "root",
    children: [
        {
            value: "child1",
            // children: [{ value: 'grandChild', children: [] }]
        },
    ],
};
// intersection types
let config = {
    server: "localhost",
    port: 8080,
    secure: true,
    timeout: 5000,
};
