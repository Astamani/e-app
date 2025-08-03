import { PrismaService } from './../prisma/prisma.service';
export declare class EnrollmentsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    enroll(studentId: string, courseId: string): Promise<{
        id: string;
        createdAt: Date;
        studentId: string;
        courseId: string;
        progress: number;
        completed: boolean;
    }>;
    getAll(): Promise<({
        course: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            description: string;
            category: string;
            instructorId: string;
        };
        student: {
            name: string | null;
            email: string;
            password: string;
            id: string;
            bio: string | null;
            profilePicture: string | null;
            role: import("@prisma/client").$Enums.Role;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        createdAt: Date;
        studentId: string;
        courseId: string;
        progress: number;
        completed: boolean;
    })[]>;
}
