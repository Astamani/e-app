import { PrismaService } from '../prisma/prisma.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';
export declare class LessonsService {
    private prisma;
    constructor(prisma: PrismaService);
    createLesson(courseId: string, dto: CreateLessonDto): import("@prisma/client").Prisma.Prisma__LessonClient<{
        id: string;
        createdAt: Date;
        title: string;
        courseId: string;
        content: string;
        videoUrl: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    getLessonsByCourse(courseId: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        title: string;
        courseId: string;
        content: string;
        videoUrl: string | null;
    }[]>;
    updateLesson(id: string, dto: UpdateLessonDto): import("@prisma/client").Prisma.Prisma__LessonClient<{
        id: string;
        createdAt: Date;
        title: string;
        courseId: string;
        content: string;
        videoUrl: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    deleteLesson(id: string): import("@prisma/client").Prisma.Prisma__LessonClient<{
        id: string;
        createdAt: Date;
        title: string;
        courseId: string;
        content: string;
        videoUrl: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
