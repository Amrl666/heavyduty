import {
  IsString,
  IsEnum,
  IsInt,
  IsOptional,
  IsObject,
  IsNotEmpty,
} from 'class-validator';
import { RestrictionType } from '../entities/road-restriction.entity';

export class CreateRoadRestrictionDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsEnum(RestrictionType)
  restriction_type: RestrictionType;

  @IsInt()
  @IsOptional()
  limit_value: number; // Nullable (misal kalau jalan ditutup total, ini null)

  @IsObject()
  @IsNotEmpty()
  geom: object;

  @IsOptional()
  start_time: string; // Format "HH:mm"

  @IsOptional()
  end_time: string; // Format "HH:mm"
}
