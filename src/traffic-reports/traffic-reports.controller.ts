import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TrafficReportsService } from './traffic-reports.service';
import { CreateTrafficReportDto } from './dto/create-traffic-report.dto';
import { UpdateTrafficReportDto } from './dto/update-traffic-report.dto';

@Controller('traffic-reports')
export class TrafficReportsController {
  constructor(private readonly trafficReportsService: TrafficReportsService) {}

  @Post()
  create(@Body() createTrafficReportDto: CreateTrafficReportDto) {
    return this.trafficReportsService.create(createTrafficReportDto);
  }

  @Get()
  findAll() {
    return this.trafficReportsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.trafficReportsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTrafficReportDto: UpdateTrafficReportDto) {
    return this.trafficReportsService.update(+id, updateTrafficReportDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.trafficReportsService.remove(+id);
  }
}
