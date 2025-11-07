import { Student } from "./student";

export class ExchangeStudent extends Student {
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

const e1 = new ExchangeStudent("Alex", "299967", "STIWK2124", "Japan");
e1.displayInfo();
