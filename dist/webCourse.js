"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebCourse = void 0;
const course_1 = require("./course");
class WebCourse extends course_1.Course {
    constructor(code, title, semester) {
        super(code, title);
        this.semester = semester;
    }
    displayCourse() {
        console.log(`Course Code: ${this.code}`);
        console.log(`Course Title: ${this.title}`);
        console.log(`Semester: ${this.semester}`);
    }
}
exports.WebCourse = WebCourse;
const course = new WebCourse("Web Dev", "CSCI101", "3");
course.displayCourse();
