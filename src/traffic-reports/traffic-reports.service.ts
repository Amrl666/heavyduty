import { Injectable } from '@nestjs/common';
import { CreateTrafficReportDto } from './dto/create-traffic-report.dto';
import { UpdateTrafficReportDto } from './dto/update-traffic-report.dto';

@Injectable()
export class TrafficReportsService {
  create(createTrafficReportDto: CreateTrafficReportDto) {
    return 'This action adds a new trafficReport';
  }

  findAll() {
    return `This action returns all trafficReports`;
  }

  findOne(id: number) {
    return `This action returns a #${id} trafficReport`;
  }

  update(id: number, updateTrafficReportDto: UpdateTrafficReportDto) {
    return `This action updates a #${id} trafficReport`;
  }

  remove(id: number) {
    return `This action removes a #${id} trafficReport`;
  }
}
