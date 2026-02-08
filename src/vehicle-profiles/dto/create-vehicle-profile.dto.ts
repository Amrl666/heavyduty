/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsString, IsEnum, IsInt, IsNotEmpty, Min } from 'class-validator';
import { VehicleType } from '../entities/vehicle-profile.entity';

export class CreateVehicleProfileDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEnum(VehicleType)
  type: VehicleType;

  @IsInt()
  @Min(0)
  height_cm: number;
  @IsInt()
  @Min(0)
  width_cm: number;

  @IsInt()
  @Min(0)
  weight_kg: number;

  @IsInt()
  @Min(2)
  axles: number;
}