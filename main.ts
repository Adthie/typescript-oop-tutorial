import { Student } from "./student";
import { ExchangeStudent } from "./exchangeStudent";
import { GraduateStudent } from "./graduateStudent";
import { Lecturer } from "./lecturer";
import { WebCourse } from "./webCourse";

const student1 = new Student("Aina", "S123", "BCS");
const exchStudent = new ExchangeStudent("Ken", "E456", "BCS", "Japan");
const gradStudent = new GraduateStudent("Siti", "G789", "MIT", "AI Research");
const lecturer = new Lecturer("Dr. Amir", "L001", "Computer Science");
const course = new WebCourse("Web Dev", "CSCI101", "3");

console.log("=== Student Information ===");
student1.displayInfo();

console.log("\n=== Exchange Student Information ===");
exchStudent.displayInfo();

console.log("\n=== Graduate Student Information ===");
gradStudent.displayInfo();

console.log("\n=== Lecturer Information ===");
lecturer.displayRole();

console.log("\n=== Course Information ===");
course.displayCourse();