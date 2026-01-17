// backend/src/modules/auth/auth.service.ts
import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthDto } from '../dto/auth.dto';
import { PrismaService } from '../../../@core/database/prisma.service';
// Assuming PrismaService is in src/@core/database/

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService, // Inject PrismaService
        private jwtService: JwtService, // Inject JwtService
    ) { }

    // --- Utility Functions ---

    // Hashes the password using a salt round of 10
    private async hashPassword(password: string): Promise<string> {
        const saltRounds = 10;
        return bcrypt.hash(password, saltRounds);
    }

    // Compares the provided password against the stored hash
    private async comparePasswords(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password, hash);
    }

    // Generates the JWT token
    private async signToken(userId: number, email: string): Promise<{ accessToken: string }> {
        const payload = { email, sub: userId.toString() };
        const accessToken = await this.jwtService.signAsync(payload);
        return { accessToken };
    }

    // --- Core Methods: Registration ---

    async register(dto: AuthDto) {
        // 1. Check if user already exists
        const existingUser = await this.prisma.user.findUnique({
            where: { email: dto.email }
        });
        if (existingUser) {
            // Use BadRequestException for client errors (e.g., duplicate data)
            throw new BadRequestException('User with this email already exists.');
        }

        // 2. Hash password 
        const hashedPassword = await this.hashPassword(dto.password);

        try {
            // 3. Create user in the database
            const user = await this.prisma.user.create({
                data: {
                    email: dto.email,
                    password: hashedPassword, // Store the hash
                },
                select: { id: true, email: true }, // Select only non-sensitive fields to return
            });

            // 4. Generate and return JWT (Automatic Login)
            return this.signToken(user.id, user.email);

        } catch (error) {
            // Handle potential Prisma errors during creation (e.g., unexpected schema issue)
            console.error(error);
            throw new BadRequestException('Could not create user.');
        }
    }

    // --- Core Methods: Login ---

    async login(dto: AuthDto) {
        // 1. Find user by email
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email }
        });

        if (!user) {
            // Use UnauthorizedException for authentication failures
            throw new UnauthorizedException('Invalid credentials.');
        }

        // 2. Compare passwords
        const isMatch = await this.comparePasswords(dto.password, user.password);

        if (!isMatch) {
            throw new UnauthorizedException('Invalid credentials.');
        }

        // 3. Generate and return JWT
        return this.signToken(user.id, user.email);
    }
}