import { Course } from "./course";

export class WebCourse extends Course {
  private semester: string;

  constructor(code: string, title: string, semester: string) {
    super(code, title);
    this.semester = semester;
  }

  displayCourse(): void {
    console.log(`Course Code: ${this.code}`);
    console.log(`Course Title: ${this.title}`);
    console.log(`Semester: ${this.semester}`);
  }
}

const course = new WebCourse("Web Dev", "CSCI101", "3");
course.displayCourse();

