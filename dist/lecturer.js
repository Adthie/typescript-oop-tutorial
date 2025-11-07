"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Lecturer = void 0;
class Lecturer {
    constructor(name, id, department) {
        this.name = name;
        this.id = id;
        this.department = department;
    }
    displayRole() {
        console.log(`Lecturer: ${this.name}, Department: ${this.department}`);
    }
}
exports.Lecturer = Lecturer;
