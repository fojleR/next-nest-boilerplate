// backend/src/modules/contents/contents.controller.ts (Example)
import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from '../../@core/guards/api-key.guard';

@Controller('contents')
export class ContentsController {
    @UseGuards(ApiKeyGuard)
    @Get('internal-data')
    getInternalData() {
        return { data: 'This is protected by an API Key.' };
    }
}