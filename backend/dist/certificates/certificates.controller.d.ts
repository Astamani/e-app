import { CertificatesService } from './certificates.service';
import { Response } from 'express';
export declare class CertificatesController {
    private readonly certificatesService;
    constructor(certificatesService: CertificatesService);
    generateCertificate(courseId: string, req: any, res: Response): Promise<void>;
}
