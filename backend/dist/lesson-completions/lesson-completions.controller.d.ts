import { LessonCompletionsService } from './lesson-completions.service';
export declare class LessonCompletionsController {
    private readonly lessonCompletionsService;
    constructor(lessonCompletionsService: LessonCompletionsService);
    completeLesson(req: any, courseId: string, lessonId: string): Promise<{
        id: string;
        studentId: string;
        courseId: string;
        lessonId: string;
        completedAt: Date;
    }>;
    getCompletedLessons(req: any, courseId: string): Promise<{
        lessonId: string;
        completedAt: Date;
    }[]>;
}
