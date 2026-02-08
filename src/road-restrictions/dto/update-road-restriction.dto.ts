import { PartialType } from '@nestjs/mapped-types';
import { CreateRoadRestrictionDto } from './create-road-restriction.dto';

export class UpdateRoadRestrictionDto extends PartialType(CreateRoadRestrictionDto) {}
