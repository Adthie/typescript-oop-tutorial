abstract class Person {
  constructor(public name: string) {}

  abstract displayRole(): void;
}

class Student extends Person {
  displayRole(): void {
    console.log(`${this.name} is a Student`);
  }
}

class Staff extends Person {
  displayRole(): void {
    console.log(`${this.name} is a Staff`);
  }
}

// Import the real Lecturer class from lecturer.ts
import { Lecturer } from "./lecturer";

const people: Person[] = [
  new Student("John"),
  new Staff("Jane"),
  new Lecturer("Mr. Azmi", "L001", "SOC")
];

for (const person of people) {
  person.displayRole();
}