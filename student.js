"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
var Student = /** @class */ (function () {
    function Student(name, matric, course) {
        this.name = name;
        this.matric = matric;
        this.course = course;
    }
    Student.prototype.displayInfo = function () {
        console.log("Name: ".concat(this.name));
        console.log("Matric: ".concat(this.matric));
        console.log("Course: ".concat(this.course));
    };
    return Student;
}());
exports.Student = Student;
var s1 = new Student("Zhamri", "271234", "STIWK2124 Web Engineering");
s1.displayInfo();
