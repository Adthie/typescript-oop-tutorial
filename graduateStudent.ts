class Student {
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

class GraduateStudent extends Student {
  private thesisTitle: string;

  constructor(name: string, matric: string, course: string, thesisTitle: string) {
    super(name, matric, course);
    this.thesisTitle = thesisTitle;
  }

  displayInfo(): void {
    super.displayInfo();
    console.log(`Thesis Title: ${this.thesisTitle}`);
  }
}

const g1 = new GraduateStudent("Aina", "273456", "STIWK3014", "Kafka Stream Processing");
g1.displayInfo();
