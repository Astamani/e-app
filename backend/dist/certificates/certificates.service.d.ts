import { PrismaService } from '../prisma/prisma.service';
export declare class CertificatesService {
    private prisma;
    constructor(prisma: PrismaService);
    checkEligibility(studentId: string, courseId: string): Promise<boolean>;
    generatePDF(studentId: string, courseId: string): Promise<NodeJS.ReadableStream>;
}
