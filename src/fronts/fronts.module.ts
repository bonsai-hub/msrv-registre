import { Module } from '@nestjs/common';
import { DeployTokenGuard } from './deploy-token.guard.js';
import { FrontsController } from './fronts.controller.js';
import { FrontsService } from './fronts.service.js';

@Module({
  controllers: [FrontsController],
  providers: [FrontsService, DeployTokenGuard],
})
export class FrontsModule {}
