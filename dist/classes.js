"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        return `Hello, my name is ${this.name}, and I'm ${this.age} yrs old`;
    }
}
const new_person = new Person('Diya', 19);
console.log(new_person.greet());
console.log(new_person.name);
/*
access modifiers (public, private, protected)

public: Accessible from anywhere. This is the default if no modifier is specified.
private: Accessible only within the class.
protected: Accessible within the class and its subclasses.
*/
class Car1 {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    getModel() {
        return this.model;
    }
}
const newCar = new Car1('Tesla', 'Model 10', 2024);
console.log(newCar.getModel());
// console.log(newCar.model);
// inheritance
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    makeSound() {
        console.log('Some generic sound...');
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name);
    }
}
const dog = new Dog('Puppy');
dog.makeSound();
// Abstract class
class Shape {
    printArea() {
        console.log(`The area is ${this.getArea()}`);
    }
}
class Rectangle extends Shape {
    width;
    height;
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }
    getArea() {
        return this.width * this.height;
    }
}
const rect = new Rectangle(5, 10);
rect.printArea();
// setters & getters
class Circle {
    _radius;
    strlength;
    constructor(radius) {
        this._radius = radius;
    }
    get radius() {
        return this._radius;
    }
    set radius(value) {
        if (value <= 0) {
            throw new Error('Radius must be positive');
        }
        this._radius = value;
    }
}
const circle = new Circle(10);
console.log(circle.radius);
circle.radius = 12;
console.log(circle.radius);
// circle.radius = -5;
// console.log(circle.radius);
circle.strlength = 2;
console.log(circle.strlength); // Non-null assertion
