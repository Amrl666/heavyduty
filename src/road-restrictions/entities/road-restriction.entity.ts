import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum RestrictionType {
  MAX_HEIGHT = 'MAX_HEIGHT',
  MAX_WEIGHT = 'MAX_WEIGHT',
  MAX_WIDTH = 'MAX_WIDTH',
  ROAD_CLOSURE = 'ROAD_CLOSURE',
  TIME_RESTRICTION = 'TIME_RESTRICTION',
}

@Entity('road_restrictions')
export class RoadRestriction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column()
  admin_id: string;

  @Column({
    type: 'geometry',
    spatialFeatureType: 'Geometry',
    srid: 4326,
  })
  geom: string;

  @Column({
    type: 'enum',
    enum: RestrictionType,
  })
  restriction_type: RestrictionType;

  @Column('int', { nullable: true })
  limit_value: number;

  @Column('jsonb', { nullable: true })
  active_days: string[];

  @Column('time', { nullable: true })
  start_time: string;

  @Column('time', { nullable: true })
  end_time: string;

  @Column('int', { nullable: true })
  priority: number;

  @Column({ default: true })
  is_active: boolean;
}
