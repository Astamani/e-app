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
Object.defineProperty(exports, "__esModule", { value: true });
exports.LessonCompletionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let LessonCompletionsService = class LessonCompletionsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async completeLesson(studentId, courseId, lessonId) {
        const lesson = await this.prisma.lesson.findUnique({
            where: { id: lessonId },
        });
        if (!lesson || lesson.courseId !== courseId) {
            throw new common_1.NotFoundException('Lesson does not belong to the given course');
        }
        const lessonWithPrereqs = await this.prisma.lesson.findUnique({
            where: { id: lessonId },
            include: {
                prerequisites: true,
            },
        });
        const requiredLessons = lessonWithPrereqs?.prerequisites ?? [];
        if (requiredLessons.length > 0) {
            const completedLessons = await this.prisma.lessonCompletion.findMany({
                where: {
                    studentId,
                    lessonId: {
                        in: requiredLessons.map((lesson) => lesson.id),
                    },
                },
                select: { lessonId: true },
            });
            const completedLessonIds = completedLessons.map((l) => l.lessonId);
            const uncompleted = requiredLessons.filter((lesson) => !completedLessonIds.includes(lesson.id));
            if (uncompleted.length > 0) {
                throw new common_1.BadRequestException(`You must complete all prerequisite lessons before completing this one.`);
            }
        }
        return this.prisma.lessonCompletion.upsert({
            where: {
                studentId_lessonId: {
                    studentId,
                    lessonId,
                },
            },
            update: {},
            create: {
                studentId,
                courseId,
                lessonId,
            },
        });
    }
    async getCompletedLessons(studentId, courseId) {
        return this.prisma.lessonCompletion.findMany({
            where: {
                studentId,
                courseId,
            },
            select: {
                lessonId: true,
                completedAt: true,
            },
        });
    }
};
exports.LessonCompletionsService = LessonCompletionsService;
exports.LessonCompletionsService = LessonCompletionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LessonCompletionsService);
//# sourceMappingURL=lesson-completions.service.js.map