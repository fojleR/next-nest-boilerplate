// src/@core/database/database.module.ts
import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // Make it available everywhere
@Module({
    providers: [PrismaService],
    exports: [PrismaService],
})
export class DatabaseModule { }