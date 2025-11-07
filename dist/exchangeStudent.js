"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExchangeStudent = void 0;
const student_1 = require("./student");
class ExchangeStudent extends student_1.Student {
    constructor(name, matric, course, country) {
        super(name, matric, course);
        this.country = country;
    }
    displayInfo() {
        super.displayInfo();
        console.log(`Country: ${this.country}`);
    }
}
exports.ExchangeStudent = ExchangeStudent;
const e1 = new ExchangeStudent("Alex", "299967", "STIWK2124", "Japan");
e1.displayInfo();
