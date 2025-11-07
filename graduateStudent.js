var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Student = /** @class */ (function () {
    function Student(name, matric, course) {
        this.name = name;
        this.matric = matric;
        this.course = course;
    }
    Student.prototype.displayInfo = function () {
        console.log("Name: ".concat(this.name));
        console.log("Matric: ".concat(this.matric));
        console.log("Course: ".concat(this.course));
    };
    return Student;
}());
var GraduateStudent = /** @class */ (function (_super) {
    __extends(GraduateStudent, _super);
    function GraduateStudent(name, matric, course, thesisTitle) {
        var _this = _super.call(this, name, matric, course) || this;
        _this.thesisTitle = thesisTitle;
        return _this;
    }
    GraduateStudent.prototype.displayInfo = function () {
        _super.prototype.displayInfo.call(this);
        console.log("Thesis Title: ".concat(this.thesisTitle));
    };
    return GraduateStudent;
}(Student));
var g1 = new GraduateStudent("Aina", "273456", "STIWK3014", "Kafka Stream Processing");
g1.displayInfo();
