import { PartialType } from '@nestjs/mapped-types';
import { CreateVehicleProfileDto } from './create-vehicle-profile.dto';

export class UpdateVehicleProfileDto extends PartialType(CreateVehicleProfileDto) {}
