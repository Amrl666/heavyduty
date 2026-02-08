import { Controller, Post, Body, Get } from '@nestjs/common';
import { RoadRestrictionsService } from './road-restrictions.service';
import { CreateRoadRestrictionDto } from './dto/create-road-restriction.dto';

@Controller('road-restrictions')
export class RoadRestrictionsController {
  constructor(
    private readonly roadRestrictionsService: RoadRestrictionsService,
  ) {}

  @Post()
  create(@Body() dto: CreateRoadRestrictionDto) {
    return this.roadRestrictionsService.create(dto);
  }

  @Get()
  findAll() {
    return this.roadRestrictionsService.findAll();
  }
}
