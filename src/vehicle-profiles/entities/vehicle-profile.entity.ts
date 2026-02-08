import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum VehicleType {
  TRUCK = 'TRUCK',
  BUS = 'BUS',
  PICKUP = 'PICKUP',
}

@Entity('vehicle_profiles')
export class VehicleProfile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({
    type: 'enum',
    enum: VehicleType,
  })
  type: VehicleType;

  @Column('int')
  height_cm: number;

  @Column('int')
  width_cm: number;

  @Column('int')
  weight_kg: number;

  @Column('int')
  axles: number;

  @Column({ default: true })
  is_active: boolean;

  // Relasi Balik ke User
  @ManyToOne(() => User, (user) => user.vehicles)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
