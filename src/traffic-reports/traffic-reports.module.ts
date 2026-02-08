import { Module } from '@nestjs/common';
import { TrafficReportsService } from './traffic-reports.service';
import { TrafficReportsController } from './traffic-reports.controller';

@Module({
  controllers: [TrafficReportsController],
  providers: [TrafficReportsService],
})
export class TrafficReportsModule {}
