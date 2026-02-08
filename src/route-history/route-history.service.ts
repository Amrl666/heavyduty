import { Injectable } from '@nestjs/common';
import { CreateRouteHistoryDto } from './dto/create-route-history.dto';
import { UpdateRouteHistoryDto } from './dto/update-route-history.dto';

@Injectable()
export class RouteHistoryService {
  create(createRouteHistoryDto: CreateRouteHistoryDto) {
    return 'This action adds a new routeHistory';
  }

  findAll() {
    return `This action returns all routeHistory`;
  }

  findOne(id: number) {
    return `This action returns a #${id} routeHistory`;
  }

  update(id: number, updateRouteHistoryDto: UpdateRouteHistoryDto) {
    return `This action updates a #${id} routeHistory`;
  }

  remove(id: number) {
    return `This action removes a #${id} routeHistory`;
  }
}
