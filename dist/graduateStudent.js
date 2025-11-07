"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GraduateStudent = void 0;
const student_1 = require("./student");
class GraduateStudent extends student_1.Student {
    constructor(name, matric, course, thesisTitle) {
        super(name, matric, course);
        this.thesisTitle = thesisTitle;
    }
    displayInfo() {
        super.displayInfo();
        console.log(`Thesis Title: ${this.thesisTitle}`);
    }
}
exports.GraduateStudent = GraduateStudent;
const g1 = new GraduateStudent("Aina", "273456", "STIWK3014", "Kafka Stream Processing");
g1.displayInfo();
