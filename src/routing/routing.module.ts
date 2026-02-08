import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoutingService } from './routing.service';
import { RoutingController } from './routing.controller';
import { RoadRestriction } from '../road-restrictions/entities/road-restriction.entity';
import { VehicleProfile } from '../vehicle-profiles/entities/vehicle-profile.entity';

@Module({
  imports: [
    HttpModule,
    TypeOrmModule.forFeature([RoadRestriction, VehicleProfile]),
  ],
  controllers: [RoutingController],
  providers: [RoutingService],
})
export class RoutingModule {}
