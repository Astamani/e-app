import { StudentDashboardService } from './student-dashboard.service';
export declare class StudentDashboardController {
    private readonly dashboardService;
    constructor(dashboardService: StudentDashboardService);
    getDashboard(req: any): Promise<{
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
