"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
class Student {
    constructor(name, matric, course) {
        this.name = name;
        this.matric = matric;
        this.course = course;
    }
    displayInfo() {
        console.log(`Name: ${this.name}`);
        console.log(`Matric: ${this.matric}`);
        console.log(`Course: ${this.course}`);
    }
}
exports.Student = Student;
const s1 = new Student("Zhamri", "271234", "STIWK2124 Web Engineering");
s1.displayInfo();
