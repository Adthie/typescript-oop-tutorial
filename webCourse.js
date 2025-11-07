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
exports.WebCourse = void 0;
var course_1 = require("./course");
var WebCourse = /** @class */ (function (_super) {
    __extends(WebCourse, _super);
    function WebCourse(code, title, semester) {
        var _this = _super.call(this, code, title) || this;
        _this.semester = semester;
        return _this;
    }
    WebCourse.prototype.displayCourse = function () {
        console.log("Course Code: ".concat(this.code));
        console.log("Course Title: ".concat(this.title));
        console.log("Semester: ".concat(this.semester));
    };
    return WebCourse;
}(course_1.Course));
exports.WebCourse = WebCourse;
var wc1 = new WebCourse("STIWK2124", "Web Engineering", "A252");
wc1.displayCourse();
