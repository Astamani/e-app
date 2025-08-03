import { PrismaService } from '../prisma/prisma.service';
export declare class StudentDashboardService {
    private prisma;
    constructor(prisma: PrismaService);
    getDashboardData(studentId: string): Promise<{
        courseId: string;
        courseTitle: string;
        totalLessons: number;
        completedLessons: number;
        progress: number;
        nextLesson: {
            id: string;
            title: string;
        } | null;
    }[]>;
}
