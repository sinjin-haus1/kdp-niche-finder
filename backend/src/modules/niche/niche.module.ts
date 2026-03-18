import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Niche, NicheSchema } from './niche.schema';
import { NicheResolver } from './niche.resolver';
import { NicheService } from './niche.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Niche.name, schema: NicheSchema }]),
  ],
  providers: [NicheResolver, NicheService],
  exports: [NicheService],
})
export class NicheModule {}
