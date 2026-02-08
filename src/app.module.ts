import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { VehicleProfilesModule } from './vehicle-profiles/vehicle-profiles.module';
import { RoadRestrictionsModule } from './road-restrictions/road-restrictions.module';
import { RouteHistoryModule } from './route-history/route-history.module';
import { TrafficReportsModule } from './traffic-reports/traffic-reports.module';
import { RoutingModule } from './routing/routing.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'admin',
      password: 'password123',
      database: 'heavyduty_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    UsersModule,
    VehicleProfilesModule,
    RoadRestrictionsModule,
    RouteHistoryModule,
    TrafficReportsModule,
    RoutingModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
