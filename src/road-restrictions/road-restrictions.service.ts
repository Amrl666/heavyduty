import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RoadRestriction } from './entities/road-restriction.entity';
import { CreateRoadRestrictionDto } from './dto/create-road-restriction.dto';

@Injectable()
export class RoadRestrictionsService {
  constructor(
    @InjectRepository(RoadRestriction)
    private restrictionRepo: Repository<RoadRestriction>,
  ) {}

  async create(dto: CreateRoadRestrictionDto) {
    const restriction = this.restrictionRepo.create({
      ...dto,
      // TypeORM otomatis handle GeoJSON ke Geometry jika tipenya benar
      geom: dto.geom as unknown as string,
    });
    return await this.restrictionRepo.save(restriction);
  }

  findAll() {
    return this.restrictionRepo.find();
  }
}
