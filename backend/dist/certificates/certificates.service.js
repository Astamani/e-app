"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CertificatesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const PDFDocument = require("pdfkit");
const stream_1 = require("stream");
let CertificatesService = class CertificatesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async checkEligibility(studentId, courseId) {
        const course = await this.prisma.course.findUnique({
            where: { id: courseId },
            include: { lessons: true },
        });
        if (!course)
            return false;
        const completed = await this.prisma.lessonCompletion.findMany({
            where: {
                studentId,
                courseId,
            },
        });
        return completed.length === course.lessons.length;
    }
    async generatePDF(studentId, courseId) {
        const student = await this.prisma.user.findUnique({
            where: { id: studentId },
        });
        const course = await this.prisma.course.findUnique({
            where: { id: courseId },
        });
        if (!student || !course) {
            throw new Error('Student or Course not found');
        }
        const doc = new PDFDocument();
        const stream = new stream_1.PassThrough();
        doc.pipe(stream);
        doc
            .fontSize(24)
            .text('Certificate of Completion', { align: 'center' })
            .moveDown(2);
        doc
            .fontSize(16)
            .text(`This certifies that`, { align: 'center' })
            .moveDown();
        doc
            .fontSize(20)
            .text(`${student.name}`, { align: 'center', underline: true })
            .moveDown();
        doc
            .fontSize(16)
            .text(`has successfully completed the course`, { align: 'center' })
            .moveDown();
        doc
            .fontSize(20)
            .text(`${course.title}`, { align: 'center', underline: true })
            .moveDown();
        doc
            .fontSize(12)
            .text(`Date: ${new Date().toLocaleDateString()}`, { align: 'right' });
        doc.end();
        return stream;
    }
};
exports.CertificatesService = CertificatesService;
exports.CertificatesService = CertificatesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CertificatesService);
//# sourceMappingURL=certificates.service.js.map