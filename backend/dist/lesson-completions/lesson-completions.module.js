"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LessonCompletionsModule = void 0;
const common_1 = require("@nestjs/common");
const lesson_completions_service_1 = require("./lesson-completions.service");
const lesson_completions_controller_1 = require("./lesson-completions.controller");
const prisma_service_1 = require("../prisma/prisma.service");
let LessonCompletionsModule = class LessonCompletionsModule {
};
exports.LessonCompletionsModule = LessonCompletionsModule;
exports.LessonCompletionsModule = LessonCompletionsModule = __decorate([
    (0, common_1.Module)({
        providers: [lesson_completions_service_1.LessonCompletionsService, prisma_service_1.PrismaService],
        controllers: [lesson_completions_controller_1.LessonCompletionsController],
    })
], LessonCompletionsModule);
//# sourceMappingURL=lesson-completions.module.js.map