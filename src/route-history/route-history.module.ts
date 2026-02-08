import { Module } from '@nestjs/common';
import { RouteHistoryService } from './route-history.service';
import { RouteHistoryController } from './route-history.controller';

@Module({
  controllers: [RouteHistoryController],
  providers: [RouteHistoryService],
})
export class RouteHistoryModule {}
