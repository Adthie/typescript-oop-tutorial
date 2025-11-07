export class Lecturer {
  name: string;
  id: string;
  department: string;

  constructor(name: string, id: string, department: string) {
    this.name = name;
    this.id = id;
    this.department = department;
  }

  displayRole(): void {
    console.log(`Lecturer: ${this.name}, Department: ${this.department}`);
  }
}
