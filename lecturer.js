var Lecturer = /** @class */ (function () {
    function Lecturer(name, id, department) {
        this.name = name;
        this.id = id;
        this.department = department;
    }
    Lecturer.prototype.displayInfo = function () {
        console.log("Name: ".concat(this.name));
        console.log("ID: ".concat(this.id));
        console.log("Department: ".concat(this.department));
    };
    return Lecturer;
}());
var lec1 = new Lecturer("Mr. Azmi", "L001", "Computing");
lec1.displayInfo();
