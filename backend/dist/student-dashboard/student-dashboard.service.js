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
exports.StudentDashboardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let StudentDashboardService = class StudentDashboardService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getDashboardData(studentId) {
        const enrollments = await this.prisma.enrollment.findMany({
            where: { studentId },
            include: {
                course: {
                    include: {
                        lessons: {
                            select: { id: true, title: true },
                        },
                    },
                },
            },
        });
        const dashboardData = await Promise.all(enrollments.map(async (enrollment) => {
            const course = enrollment.course;
            const totalLessons = course.lessons.length;
            const completedLessons = await this.prisma.lessonCompletion.findMany({
                where: {
                    studentId,
                    courseId: course.id,
                },
                select: { lessonId: true },
            });
            const completedCount = completedLessons.length;
            const progress = totalLessons > 0
                ? Math.round((completedCount / totalLessons) * 100)
                : 0;
            const nextLesson = course.lessons.find((lesson) => !completedLessons.some((cl) => cl.lessonId === lesson.id));
            return {
                courseId: course.id,
                courseTitle: course.title,
                totalLessons,
                completedLessons: completedCount,
                progress,
                nextLesson: nextLesson
                    ? {
                        id: nextLesson.id,
                        title: nextLesson.title,
                    }
                    : null,
            };
        }));
        return dashboardData;
    }
};
exports.StudentDashboardService = StudentDashboardService;
exports.StudentDashboardService = StudentDashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StudentDashboardService);
//# sourceMappingURL=student-dashboard.service.js.map