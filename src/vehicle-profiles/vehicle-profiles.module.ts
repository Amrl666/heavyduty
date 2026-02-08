import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VehicleProfilesService } from './vehicle-profiles.service';
import { VehicleProfilesController } from './vehicle-profiles.controller';
import { VehicleProfile } from './entities/vehicle-profile.entity';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([VehicleProfile]), UsersModule],
  controllers: [VehicleProfilesController],
  providers: [VehicleProfilesService],
  exports: [VehicleProfilesService],
})
export class VehicleProfilesModule {}
