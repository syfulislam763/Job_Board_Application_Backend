import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Company, CompanyDocument } from './company.schema';
import { CreateCompanyDto, UpdateCompanyDto } from './company.dto';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectModel(Company.name) private companyModel: Model<CompanyDocument>,
  ) {}

  async create(dto: CreateCompanyDto, userId: string): Promise<CompanyDocument> {

    const company = this.companyModel.findById(userId).exec();

    if(company){
      throw new ConflictException("Company already created")
    }

    return this.companyModel.create({
      ...dto,
      createdBy: new Types.ObjectId(userId),
    });
  }

  async findAll(): Promise<CompanyDocument[]> {
    return this.companyModel.find().exec();
  }

  async findOne(id: string): Promise<CompanyDocument> {
    this.validateObjectId(id);
    const company = await this.companyModel.findById(id).exec();
    if (!company) {
      throw new NotFoundException(`Company with id "${id}" not found`);
    }
    return company;
  }

  async findOnlyUserCompany(id: string): Promise<CompanyDocument> {
    this.validateObjectId(id);
    const company = await this.companyModel.findOne({createdBy: id}).exec();
    if (!company) {
      throw new NotFoundException(`No company with id "${id}" not found`);
    }
    return company;
  }

  async update(
    id: string,
    dto: UpdateCompanyDto,
    userId: string,
  ): Promise<CompanyDocument> {
    this.validateObjectId(id);
    const company = await this.findOne(id);
    this.checkOwnership(company, userId);

    return this.companyModel
      .findByIdAndUpdate(id, dto, { new: true }) // new: true returns the updated doc
      .exec();
  }

  async remove(id: string, userId: string): Promise<{ message: string }> {
    this.validateObjectId(id);
    const company = await this.findOne(id);
    this.checkOwnership(company, userId);

    await this.companyModel.findByIdAndDelete(id).exec();
    return { message: 'Company deleted successfully' };
  }

  // ── Helpers ──────────────────────────────────────────────────────────────

  private validateObjectId(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException(`"${id}" is not a valid MongoDB ObjectId`);
    }
  }

  private checkOwnership(company: CompanyDocument, userId: string) {
    if (company.createdBy.toString() !== userId) {
      throw new ForbiddenException('You can only modify companies you created');
    }
  }
}
