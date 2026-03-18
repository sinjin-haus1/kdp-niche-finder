import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type NicheDocument = Niche & Document;

@Schema({ timestamps: true })
export class Niche {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  category: string;

  @Prop()
  description: string;

  @Prop()
  keywords: string[];

  @Prop()
  competitionScore: number; // 0-100 (lower is better)

  @Prop()
  demandScore: number; // 0-100 (higher is better)

  @Prop()
  opportunityScore: number; // calculated: demandScore - competitionScore

  @Prop()
  estimatedRevenue: number; // monthly potential

  @Prop()
  bookCount: number; // number of books in this niche

  @Prop()
  avgRating: number;

  @Prop()
  trend: 'rising' | 'stable' | 'declining';

  @Prop({ type: [String], default: [] })
  relatedNiches: string[];

  @Prop()
  lastUpdated: Date;
}

export const NicheSchema = SchemaFactory.createForClass(Niche);
