"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
}
class Student extends Person {
    displayRole() {
        console.log(`${this.name} is a student.`);
    }
}
class Lecturer extends Person {
    displayRole() {
        console.log(`${this.name} is a lecturer.`);
    }
}
class Staff extends Person {
    displayRole() {
        console.log(`${this.name} is a staff member.`);
    }
}
// Polymorphism in action
const people = [
    new Student("Aina"),
    new Lecturer("Mr. Azmi"),
    new Staff("Siti")
];
for (const person of people) {
    person.displayRole();
}
//# sourceMappingURL=polymorphism.js.map