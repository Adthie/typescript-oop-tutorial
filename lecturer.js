"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Lecturer {
    name;
    id;
    department;
    constructor(name, id, department) {
        this.name = name;
        this.id = id;
        this.department = department;
    }
    displayInfo() {
        console.log(`Name: ${this.name}`);
        console.log(`ID: ${this.id}`);
        console.log(`Department: ${this.department}`);
    }
}
const lec1 = new Lecturer("Mr. Azmi", "L001", "Computing");
lec1.displayInfo();
//# sourceMappingURL=lecturer.js.map