// backend/src/@core/guards/api-key.guard.ts
import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

@Injectable()
export class ApiKeyGuard implements CanActivate {
    constructor(private configService: ConfigService) { }

    canActivate(context: ExecutionContext): boolean {
        const request: Request = context.switchToHttp().getRequest();
        // 1. Get the key from the header (standard practice)
        const apiKey = request.headers['x-api-key'] as string;

        // 2. Compare against the secret stored in environment variables
        const secretKey = this.configService.get<string>('SERVICE_API_KEY');

        if (!apiKey || apiKey !== secretKey) {
            throw new UnauthorizedException('Invalid API Key');
        }

        return true; // Access granted
    }
}