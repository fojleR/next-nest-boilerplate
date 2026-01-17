// backend/src/modules/protected/protected.controller.ts (Example)
import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import express from 'express';
import { JwtAuthGuard } from '../../@core/guards/jwt-auth.guard';

@Controller('protected')
@UseGuards(JwtAuthGuard)
export class ProtectedController {

    @Get('data')
    getProtectedData(@Req() req: express.Request) {
        // Access user from request (attached by JwtAuthGuard)
        const user = (req as any).user;
        return {
            message: 'Successfully accessed protected data.',
            source: 'Authenticated via JWT',
            user: user
        };
    }
}