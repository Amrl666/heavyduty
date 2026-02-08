import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoadRestrictionsService } from './road-restrictions.service';
import { RoadRestrictionsController } from './road-restrictions.controller';
import { RoadRestriction } from './entities/road-restriction.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RoadRestriction])],
  controllers: [RoadRestrictionsController],
  providers: [RoadRestrictionsService],
  exports: [RoadRestrictionsService],
})
export class RoadRestrictionsModule {}
