import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Job, JobDocument } from './job.schema';
import { CreateJobDto, UpdateJobDto, JobQueryDto } from './job.dto';
import { CompaniesService } from '../companies/companies.service';

@Injectable()
export class JobsService {
  constructor(
    @InjectModel(Job.name) private jobModel: Model<JobDocument>,
    private companiesService: CompaniesService,
  ) {}

  async create(dto: CreateJobDto, userId: string): Promise<JobDocument> {
    // Make sure the company exists before linking the job to it
    await this.companiesService.findOne(dto.companyId);

    const { companyId, ...rest } = dto;

    return this.jobModel.create({
      ...rest,
      company: new Types.ObjectId(companyId),
      createdBy: new Types.ObjectId(userId),
    });
  }

  async findAll(query: JobQueryDto) {
    const {
      search,
      location,
      category,
      status,
      type,
      page = 1,
      limit = 10,
    } = query;

    // Clamp limit to max 50 so nobody requests 10,000 records
    const safeLimit = Math.min(limit, 50);
    const skip = (page - 1) * safeLimit;

    // Build the filter object dynamically
    const filter: Record<string, any> = {};

    // Default to only returning active jobs unless caller asks for another status
    filter.status = status || 'active';

    // Case-insensitive partial match on location
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }

    // Exact category match (case-insensitive)
    if (category) {
      filter.category = { $regex: `^${category}$`, $options: 'i' };
    }

    // Exact type match (case-insensitive)
    if (type) {
      filter.type = { $regex: `^${type}$`, $options: 'i' };
    }

    // Full-text search on title + description (uses the text index we created in the schema)
    if (search) {
      filter.$text = { $search: search };
    }

    const [jobs, total] = await Promise.all([
      this.jobModel
        .find(filter)
        .populate('company') // replace company ObjectId with the full company document
        .sort(search ? { score: { $meta: 'textScore' } } : { createdAt: -1 })
        .skip(skip)
        .limit(safeLimit)
        .exec(),
      this.jobModel.countDocuments(filter).exec(),
    ]);

    return {
      data: jobs,
      meta: {
        total,
        page,
        limit: safeLimit,
        totalPages: Math.ceil(total / safeLimit),
      },
    };
  }

  async findOne(id: string): Promise<JobDocument> {
    this.validateObjectId(id);
    const job = await this.jobModel
      .findById(id)
      .populate('company') // include full company data
      .exec();

    if (!job) {
      throw new NotFoundException(`Job with id "${id}" not found`);
    }
    return job;
  }

  async findByCompany(companyId: string) {
    this.validateObjectId(companyId);
    // Verify company exists first
    await this.companiesService.findOne(companyId);

    return this.jobModel
      .find({ company: new Types.ObjectId(companyId), status: 'active' })
      .sort({ createdAt: -1 })
      .exec();
  }

  async update(
    id: string,
    dto: UpdateJobDto,
    userId: string,
  ): Promise<JobDocument> {
    this.validateObjectId(id);
    const job = await this.findOne(id);
    this.checkOwnership(job, userId);

    return this.jobModel
      .findByIdAndUpdate(id, dto, { new: true })
      .populate('company')
      .exec();
  }

  async remove(id: string, userId: string): Promise<{ message: string }> {
    this.validateObjectId(id);
    const job = await this.findOne(id);
    this.checkOwnership(job, userId);

    await this.jobModel.findByIdAndDelete(id).exec();
    return { message: 'Job deleted successfully' };
  }

  // ── Helpers ──────────────────────────────────────────────────────────────

  private validateObjectId(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException(`"${id}" is not a valid MongoDB ObjectId`);
    }
  }

  private checkOwnership(job: JobDocument, userId: string) {
    if (job.createdBy.toString() !== userId) {
      throw new ForbiddenException('You can only modify jobs you created');
    }
  }
}
