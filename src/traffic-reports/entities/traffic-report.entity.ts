import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

export enum ReportType {
  ACCIDENT = 'ACCIDENT',
  TRAFFIC_JAM = 'TRAFFIC_JAM',
  ROAD_DAMAGE = 'ROAD_DAMAGE',
  FLOOD = 'FLOOD',
}

@Entity('traffic_reports')
export class TrafficReport {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  user_id: string;

  @Column({
    type: 'enum',
    enum: ReportType,
  })
  report_type: ReportType;

  @Column({ type: 'geometry', spatialFeatureType: 'Point', srid: 4326 })
  geom: string;

  @Column('text')
  description: string;

  @Column('int', { default: 0 })
  upvote_count: number;

  @Column('text', { nullable: true })
  image_url: string;

  @CreateDateColumn()
  created_at: Date;
}