import { PrismaService } from 'src/prisma/prisma.service';
export declare class ProgressService {
    private prisma;
    constructor(prisma: PrismaService);
    updateProgress(studentId: string, courseId: string, progress: number): Promise<{
        id: string;
        createdAt: Date;
        studentId: string;
        courseId: string;
        progress: number;
        completed: boolean;
    }>;
    getProgress(studentId: string, courseId: string): Promise<{
        progress: number;
        completed: boolean;
    } | null>;
}
