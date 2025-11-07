"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExchangeStudent = void 0;
var student_1 = require("./student");
var ExchangeStudent = /** @class */ (function (_super) {
    __extends(ExchangeStudent, _super);
    function ExchangeStudent(name, matric, course, country) {
        var _this = _super.call(this, name, matric, course) || this;
        _this.country = country;
        return _this;
    }
    ExchangeStudent.prototype.displayInfo = function () {
        _super.prototype.displayInfo.call(this);
        console.log("Country: ".concat(this.country));
    };
    return ExchangeStudent;
}(student_1.Student));
exports.ExchangeStudent = ExchangeStudent;
var e1 = new ExchangeStudent("Alex", "299967", "STIWK2124", "Japan");
e1.displayInfo();
