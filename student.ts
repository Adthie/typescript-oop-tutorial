export class Student {
  private name: string;
  private matric: string;
  private course: string;

  constructor(name: string, matric: string, course: string) {
    this.name = name;
    this.matric = matric;
    this.course = course;
  }

  displayInfo(): void {
    console.log(`Name: ${this.name}`);
    console.log(`Matric: ${this.matric}`);
    console.log(`Course: ${this.course}`);
  }
}

const s1 = new Student("Zhamri", "271234", "STIWK2124 Web Engineering");
s1.displayInfo();
