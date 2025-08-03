import { EnrollmentsService } from './enrollments.service';
export declare class EnrollmentsController {
    private enrollmentService;
    constructor(enrollmentService: EnrollmentsService);
    enrollStudent(body: {
        studentId: string;
        courseId: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        studentId: string;
        courseId: string;
        progress: number;
        completed: boolean;
    }>;
    getAllEnrollments(): Promise<({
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
