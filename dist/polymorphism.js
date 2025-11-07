"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    constructor(name) {
        this.name = name;
    }
}
class Student extends Person {
    displayRole() {
        console.log(`${this.name} is a Student`);
    }
}
class Staff extends Person {
    displayRole() {
        console.log(`${this.name} is a Staff`);
    }
}
// Import the real Lecturer class from lecturer.ts
const lecturer_1 = require("./lecturer");
const people = [
    new Student("John"),
    new Staff("Jane"),
    new lecturer_1.Lecturer("Mr. Azmi", "L001", "SOC")
];
for (const person of people) {
    person.displayRole();
}
