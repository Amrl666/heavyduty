import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VehicleProfile } from './entities/vehicle-profile.entity';
import { CreateVehicleProfileDto } from './dto/create-vehicle-profile.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class VehicleProfilesService {
  constructor(
    @InjectRepository(VehicleProfile)
    private vehicleRepo: Repository<VehicleProfile>,
    private usersService: UsersService,
  ) {}

  async create(userId: string, dto: CreateVehicleProfileDto) {
    const user = await this.usersService.findOne(userId);
    if (!user) throw new Error('User not found');

    const newProfile = this.vehicleRepo.create({
      ...dto,
      user,
    });
    return await this.vehicleRepo.save(newProfile);
  }

  findAll() {
    return this.vehicleRepo.find({ relations: ['user'] });
  }
}
