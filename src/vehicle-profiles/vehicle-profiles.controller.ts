import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { VehicleProfilesService } from './vehicle-profiles.service';
import { CreateVehicleProfileDto } from './dto/create-vehicle-profile.dto';

@Controller('vehicle-profiles')
export class VehicleProfilesController {
  constructor(
    private readonly vehicleProfilesService: VehicleProfilesService,
  ) {}

  @Post(':userId') // POST /vehicle-profiles/UUID-USER
  create(
    @Param('userId') userId: string,
    @Body() dto: CreateVehicleProfileDto,
  ) {
    return this.vehicleProfilesService.create(userId, dto);
  }

  @Get()
  findAll() {
    return this.vehicleProfilesService.findAll();
  }
}
