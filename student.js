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

class ExchangeStudent extends Student {
  private country: string;

  constructor(name: string, matric: string, course: string, country: string) {
    super(name, matric, course);
    this.country = country;
  }

  displayInfo(): void {
    super.displayInfo();
    console.log(`Country: ${this.country}`);
  }
}

const es1 = new ExchangeStudent("Adthie", "299967", "STIWK2124 Web Engineering", "Malaysia");
es1.displayInfo();
