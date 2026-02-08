import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Brackets } from 'typeorm';
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from 'rxjs';
import {
  RoadRestriction,
  RestrictionType,
} from '../road-restrictions/entities/road-restriction.entity';
import { VehicleProfile } from '../vehicle-profiles/entities/vehicle-profile.entity';

@Injectable()
export class RoutingService {
  constructor(
    @InjectRepository(RoadRestriction)
    private restrictionRepo: Repository<RoadRestriction>,
    @InjectRepository(VehicleProfile)
    private vehicleRepo: Repository<VehicleProfile>,
    private httpService: HttpService,
  ) {}

  async findSafeRoute(vehicleId: string, origin: string, destination: string) {
    // 1. Ambil Data Truk
    const vehicle = await this.vehicleRepo.findOneBy({ id: vehicleId });
    if (!vehicle) throw new BadRequestException('Vehicle ID not found');

    // 2. Query Database: Cari zona larangan yang konflik dengan dimensi truk
    const dangerZones = await this.restrictionRepo
      .createQueryBuilder('r')
      .where('r.is_active = :active', { active: true })
      .andWhere(
        new Brackets((qb) => {
          qb.where(
            'r.restriction_type = :tHeight AND r.limit_value < :vHeight',
            {
              tHeight: RestrictionType.MAX_HEIGHT,
              vHeight: vehicle.height_cm,
            },
          )
            .orWhere(
              'r.restriction_type = :tWeight AND r.limit_value < :vWeight',
              {
                tWeight: RestrictionType.MAX_WEIGHT,
                vWeight: vehicle.weight_kg,
              },
            )
            .orWhere('r.restriction_type = :tClosed', {
              tClosed: RestrictionType.ROAD_CLOSURE,
            });
        }),
      )
      .getMany();

    // 3. Ambil Titik Koordinat (Centroid) dari Zona Bahaya untuk di-Exclude
    // Kita pakai raw query PostGIS untuk mengambil titik tengah
    const excludePoints: string[] = [];
    
    if (dangerZones.length > 0) {
      for (const zone of dangerZones) {
        // Query PostGIS: Ambil X (lon) dan Y (lat) dari tengah polygon
        const result: { lon: number; lat: number }[] =
          await this.restrictionRepo.query(
            `SELECT ST_X(ST_Centroid(geom)) as lon, ST_Y(ST_Centroid(geom)) as lat 
           FROM road_restrictions WHERE id = $1`,
            [zone.id],
          );
        if (result.length > 0) {
          // Format Mapbox: point(lon,lat)
          excludePoints.push(`point(${result[0].lon},${result[0].lat})`);
        }
      }
    }

    const excludeParam = excludePoints.join(',');

    // 4. Tembak API Mapbox
    // Ganti token ini dengan token aslimu nanti di .env
    const MAPBOX_TOKEN = process.env.MAPBOX_TOKEN || 'pk.YOUR_TOKEN_HERE';
    const mapboxUrl = `https://api.mapbox.com/directions/v5/mapbox/driving-traffic/${origin};${destination}`;

    try {
      const response = await lastValueFrom(
        this.httpService.get(mapboxUrl, {
          params: {
            access_token: MAPBOX_TOKEN,
            geometries: 'geojson',
            overview: 'full',
            exclude: excludeParam.length > 0 ? excludeParam : undefined, // FITUR UTAMA
          },
        }),
      );

      return {
        vehicle: vehicle.name,
        route: response.data.routes[0],
        restrictions_avoided: dangerZones.map((z) => z.title),
        message:
          excludePoints.length > 0
            ? `Rute dialihkan menghindari ${dangerZones.length} lokasi berbahaya.`
            : 'Rute aman, tidak ada larangan ditemukan.',
      };
    } catch (error) {
      console.error(error);
      throw new BadRequestException('Gagal menghubungi Mapbox API');
    }
  }
}

