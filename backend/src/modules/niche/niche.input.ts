import { InputType, Field, Float, Int } from '@nestjs/graphql';

@InputType()
export class CreateNicheInput {
  @Field()
  name: string;

  @Field()
  category: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => [String], { nullable: true })
  keywords?: string[];

  @Field(() => Int)
  competitionScore: number;

  @Field(() => Int)
  demandScore: number;

  @Field(() => Float, { nullable: true })
  estimatedRevenue?: number;

  @Field(() => Int, { nullable: true })
  bookCount?: number;

  @Field(() => Float, { nullable: true })
  avgRating?: number;

  @Field({ nullable: true })
  trend?: 'rising' | 'stable' | 'declining';

  @Field(() => [String], { nullable: true })
  relatedNiches?: string[];
}
