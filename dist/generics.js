"use strict";
/* generics
 Generics are a way to create components (functions, classes or interfaces)
 that work with different types without losing type safety
*/
Object.defineProperty(exports, "__esModule", { value: true });
// generic function
function genericIdentity(arg) {
    return arg;
}
console.log(genericIdentity(10));
console.log(genericIdentity('Hi'));
console.log(genericIdentity(true));
let keyPairValue = {
    key: 'pair',
    value: 10
};
// generic constraints
function getLength(item) {
    return item.length;
}
console.log(getLength('Hello'));
console.log(getLength([1, 2, 3]));
// console.log(getLength(123));
// generic classes
class Box {
    contents;
    constructor(value) {
        this.contents = value;
    }
    getContents() {
        return this.contents;
    }
}
const numberBox = new Box(100);
console.log(numberBox.getContents());
const stringBox = new Box('Hello');
console.log(stringBox.getContents());
class Stack {
    items = [];
    push(item) {
        this.items.push(item);
    }
    pop() {
        return this.items.pop();
    }
    getStack() {
        return this.items;
    }
}
const numberStack = new Stack();
numberStack.push(10);
numberStack.push(20);
console.log(numberStack.getStack());
console.log(numberStack.pop());
console.log(numberStack.getStack());
const stringStack = new Stack();
stringStack.push('Hi');
stringStack.push('There');
console.log(stringStack.getStack());
console.log(stringStack.pop());
console.log(stringStack.getStack());
