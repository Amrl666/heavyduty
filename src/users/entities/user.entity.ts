import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { VehicleProfile } from '../../vehicle-profiles/entities/vehicle-profile.entity';

export enum UserRole {
  DRIVER = 'DRIVER',
  DISHUB_ADMIN = 'DISHUB_ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password_hash: string;

  @Column()
  full_name: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.DRIVER,
  })
  role: UserRole;

  @CreateDateColumn()
  created_at: Date;

  // Relasi: Satu user bisa punya banyak kendaraan
  @OneToMany(() => VehicleProfile, (vehicle) => vehicle.user)
  vehicles: VehicleProfile[];
}
