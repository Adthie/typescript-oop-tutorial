"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    name;
    matric;
    course;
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
class GraduateStudent extends Student {
    thesisTitle;
    constructor(name, matric, course, thesisTitle) {
        super(name, matric, course);
        this.thesisTitle = thesisTitle;
    }
    displayInfo() {
        super.displayInfo();
        console.log(`Thesis Title: ${this.thesisTitle}`);
    }
}
const g1 = new GraduateStudent("Aina", "273456", "STIWK3014", "Kafka Stream Processing");
g1.displayInfo();
//# sourceMappingURL=graduateStudent.js.map