import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { NicheService } from './niche.service';
import { Niche } from './niche.schema';
import { CreateNicheInput } from './niche.input';

@Resolver(() => Niche)
export class NicheResolver {
  constructor(private readonly nicheService: NicheService) {}

  @Query(() => [Niche])
  async niches(): Promise<Niche[]> {
    return this.nicheService.findAll();
  }

  @Query(() => Niche, { nullable: true })
  async niche(@Args('id') id: string): Promise<Niche | null> {
    return this.nicheService.findOne(id);
  }

  @Query(() => [Niche])
  async topOpportunities(
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<Niche[]> {
    return this.nicheService.findTopOpportunities(limit);
  }

  @Query(() => [Niche])
  async nichesByCategory(@Args('category') category: string): Promise<Niche[]> {
    return this.nicheService.findByCategory(category);
  }

  @Query(() => [Niche])
  async searchNiches(@Args('query') query: string): Promise<Niche[]> {
    return this.nicheService.searchNiches(query);
  }

  @Query(() => [Niche])
  async discoverNiches(@Args('seedTopic') seedTopic: string): Promise<Niche[]> {
    return this.nicheService.discoverNiches(seedTopic);
  }

  @Mutation(() => Niche)
  async createNiche(@Args('input') input: CreateNicheInput): Promise<Niche> {
    return this.nicheService.create(input);
  }
}
