"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LessonCompletionsController = void 0;
const common_1 = require("@nestjs/common");
const lesson_completions_service_1 = require("./lesson-completions.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let LessonCompletionsController = class LessonCompletionsController {
    lessonCompletionsService;
    constructor(lessonCompletionsService) {
        this.lessonCompletionsService = lessonCompletionsService;
    }
    async completeLesson(req, courseId, lessonId) {
        const studentId = req.user.userId;
        return this.lessonCompletionsService.completeLesson(studentId, courseId, lessonId);
    }
    async getCompletedLessons(req, courseId) {
        const studentId = req.user.userId;
        return this.lessonCompletionsService.getCompletedLessons(studentId, courseId);
    }
};
exports.LessonCompletionsController = LessonCompletionsController;
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)(':courseId/:lessonId'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('courseId')),
    __param(2, (0, common_1.Param)('lessonId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], LessonCompletionsController.prototype, "completeLesson", null);
__decorate([
    (0, common_1.Get)(':courseId'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('courseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], LessonCompletionsController.prototype, "getCompletedLessons", null);
exports.LessonCompletionsController = LessonCompletionsController = __decorate([
    (0, common_1.Controller)('lesson-completions'),
    __metadata("design:paramtypes", [lesson_completions_service_1.LessonCompletionsService])
], LessonCompletionsController);
//# sourceMappingURL=lesson-completions.controller.js.map