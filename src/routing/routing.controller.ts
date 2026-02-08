import { Controller, Get, Query } from '@nestjs/common';
import { RoutingService } from './routing.service';

@Controller('routes')
export class RoutingController {
  constructor(private readonly routingService: RoutingService) {}

  // GET /routes/calculate?origin=110.3,-7.8&dest=110.4,-7.9&vehicle_id=UUID
  @Get('calculate')
  async calculateRoute(
    @Query('origin') origin: string,
    @Query('dest') dest: string,
    @Query('vehicle_id') vehicleId: string,
  ) {
    return this.routingService.findSafeRoute(vehicleId, origin, dest);
  }
}
