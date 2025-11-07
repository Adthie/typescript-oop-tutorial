abstract class Person {
  constructor(public name: string) {}

  abstract displayRole(): void;
}

class Student extends Person {
  displayRole(): void {
    console.log(`${this.name} is a student.`);
  }
}

class Lecturer extends Person {
  displayRole(): void {
    console.log(`${this.name} is a lecturer.`);
  }
}

class Staff extends Person {
  displayRole(): void {
    console.log(`${this.name} is a staff member.`);
  }
}

// Polymorphism in action
const people: Person[] = [
  new Student("Aina"),
  new Lecturer("Mr. Azmi"),
  new Staff("Siti")
];

for (const person of people) {
  person.displayRole();
}
