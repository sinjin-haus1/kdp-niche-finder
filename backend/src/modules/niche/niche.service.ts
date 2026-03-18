import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Niche, NicheDocument } from './niche.schema';
import { CreateNicheInput } from './niche.input';

@Injectable()
export class NicheService {
  constructor(
    @InjectModel(Niche.name) private nicheModel: Model<NicheDocument>,
  ) {}

  async findAll(): Promise<Niche[]> {
    return this.nicheModel.find().sort({ opportunityScore: -1 }).exec();
  }

  async findOne(id: string): Promise<Niche> {
    return this.nicheModel.findById(id).exec();
  }

  async findTopOpportunities(limit: number = 10): Promise<Niche[]> {
    return this.nicheModel
      .find()
      .sort({ opportunityScore: -1 })
      .limit(limit)
      .exec();
  }

  async findByCategory(category: string): Promise<Niche[]> {
    return this.nicheModel.find({ category }).sort({ opportunityScore: -1 }).exec();
  }

  async create(input: CreateNicheInput): Promise<Niche> {
    const niche = new this.nicheModel({
      ...input,
      opportunityScore: input.demandScore - input.competitionScore,
    });
    return niche.save();
  }

  async searchNiches(query: string): Promise<Niche[]> {
    return this.nicheModel
      .find({
        $or: [
          { name: { $regex: query, $options: 'i' } },
          { keywords: { $in: [new RegExp(query, 'i')] } },
        ],
      })
      .sort({ opportunityScore: -1 })
      .limit(20)
      .exec();
  }

  // Mock AI-powered niche discovery
  async discoverNiches(seedTopic: string): Promise<Niche[]> {
    // In production, this would scrape Amazon, analyze data, etc.
    const mockNiches: CreateNicheInput[] = [
      {
        name: `${seedTopic} Guide for Beginners`,
        category: 'Education',
        description: `A comprehensive beginner's guide to ${seedTopic}`,
        keywords: [seedTopic, 'beginner', 'guide', 'how to'],
        competitionScore: 35,
        demandScore: 78,
        estimatedRevenue: 450,
        bookCount: 120,
        avgRating: 4.2,
        trend: 'rising',
        relatedNiches: [`${seedTopic} Advanced`, `${seedTopic} Tips`],
      },
      {
        name: `${seedTopic} Business Models`,
        category: 'Business',
        description: `Profitable business models in ${seedTopic}`,
        keywords: [seedTopic, 'business', 'money', 'profit'],
        competitionScore: 22,
        demandScore: 85,
        estimatedRevenue: 680,
        bookCount: 45,
        avgRating: 4.5,
        trend: 'rising',
        relatedNiches: [`${seedTopic} Marketing`, `${seedTopic} Strategy`],
      },
      {
        name: `${seedTopic} Self Help`,
        category: 'Self-Help',
        description: `Transform your life with ${seedTopic}`,
        keywords: [seedTopic, 'self help', 'motivation', 'success'],
        competitionScore: 55,
        demandScore: 92,
        estimatedRevenue: 820,
        bookCount: 280,
        avgRating: 4.1,
        trend: 'stable',
        relatedNiches: [`${seedTopic} Mindset`, `${seedTopic} Habits`],
      },
    ];

    const created = await Promise.all(
      mockNiches.map((input) => this.create(input)),
    );
    return created;
  }
}
