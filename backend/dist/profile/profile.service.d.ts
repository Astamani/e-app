import { PrismaService } from '../prisma/prisma.service';
export declare class ProfileService {
    private prisma;
    constructor(prisma: PrismaService);
    getProfile(userId: string): Promise<{
        name: string | null;
        email: string;
        id: string;
        bio: string | null;
        profilePicture: string | null;
        role: import("@prisma/client").$Enums.Role;
    }>;
    updateProfile(userId: string, data: any): Promise<{
        name: string | null;
        email: string;
        password: string;
        id: string;
        bio: string | null;
        profilePicture: string | null;
        role: import("@prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
