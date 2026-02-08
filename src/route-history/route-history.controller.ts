import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RouteHistoryService } from './route-history.service';
import { CreateRouteHistoryDto } from './dto/create-route-history.dto';
import { UpdateRouteHistoryDto } from './dto/update-route-history.dto';

@Controller('route-history')
export class RouteHistoryController {
  constructor(private readonly routeHistoryService: RouteHistoryService) {}

  @Post()
  create(@Body() createRouteHistoryDto: CreateRouteHistoryDto) {
    return this.routeHistoryService.create(createRouteHistoryDto);
  }

  @Get()
  findAll() {
    return this.routeHistoryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.routeHistoryService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRouteHistoryDto: UpdateRouteHistoryDto) {
    return this.routeHistoryService.update(+id, updateRouteHistoryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.routeHistoryService.remove(+id);
  }
}
