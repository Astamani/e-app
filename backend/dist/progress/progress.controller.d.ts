import { ProgressService } from './progress.service';
export declare class ProgressController {
    private progressService;
    constructor(progressService: ProgressService);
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
