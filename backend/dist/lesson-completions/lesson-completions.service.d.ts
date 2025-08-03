import { PrismaService } from '../prisma/prisma.service';
export declare class LessonCompletionsService {
    private prisma;
    constructor(prisma: PrismaService);
    completeLesson(studentId: string, courseId: string, lessonId: string): Promise<{
        id: string;
        studentId: string;
        courseId: string;
        lessonId: string;
        completedAt: Date;
    }>;
    getCompletedLessons(studentId: string, courseId: string): Promise<{
        lessonId: string;
        completedAt: Date;
    }[]>;
}
