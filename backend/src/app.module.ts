import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { MongooseModule } from '@nestjs/mongoose';
import { NicheModule } from './modules/niche/niche.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { ScrapeModule } from './modules/scrape/scrape.module';

@Module({
  imports: [
    // MongoDB connection
    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/kdp-niche-finder',
    ),
    
    // GraphQL configuration
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      playground: true,
      introspection: true,
    }),
    
    // Feature modules
    NicheModule,
    AnalyticsModule,
    ScrapeModule,
  ],
})
export class AppModule {}
