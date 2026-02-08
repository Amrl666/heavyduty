import { PartialType } from '@nestjs/mapped-types';
import { CreateRouteHistoryDto } from './create-route-history.dto';

export class UpdateRouteHistoryDto extends PartialType(CreateRouteHistoryDto) {}
