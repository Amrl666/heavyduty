import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('route_history')
export class RouteHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  user_id: string;

  @Column()
  vehicle_id: string;

  @Column({ type: 'geometry', spatialFeatureType: 'Point', srid: 4326 })
  origin_geom: string;

  @Column({ type: 'geometry', spatialFeatureType: 'Point', srid: 4326 })
  destination_geom: string;

  @Column('float')
  distance_km: number;

  @Column('int')
  duration_minutes: number;

  @CreateDateColumn()
  recorded_at: Date;
}