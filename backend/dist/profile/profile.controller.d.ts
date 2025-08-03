import { ProfileService } from './profile.service';
export declare class ProfileController {
    private readonly profileService;
    constructor(profileService: ProfileService);
    getProfile(req: any): Promise<{
        name: string | null;
        email: string;
        id: string;
        bio: string | null;
        profilePicture: string | null;
        role: import("@prisma/client").$Enums.Role;
    }>;
    updateProfile(req: any, body: any): Promise<{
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
