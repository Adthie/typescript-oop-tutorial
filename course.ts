export abstract class Course {
  protected code: string;
  protected title: string;

  constructor(code: string, title: string) {
    this.code = code;
    this.title = title;
  }

  abstract displayCourse(): void;
}
