interface Person {
  name: string;
  id: string;
  displayInfo(): void;
}

class Lecturer implements Person {
  name: string;
  id: string;
  department: string;

  constructor(name: string, id: string, department: string) {
    this.name = name;
    this.id = id;
    this.department = department;
  }

  displayInfo(): void {
    console.log(`Name: ${this.name}`);
    console.log(`ID: ${this.id}`);
    console.log(`Department: ${this.department}`);
  }
}

const lec1 = new Lecturer("Mr. Azmi", "L001", "Computing");
lec1.displayInfo();
