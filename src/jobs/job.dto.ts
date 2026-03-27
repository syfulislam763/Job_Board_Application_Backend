import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsBoolean,
  IsOptional,
  IsArray,
  IsEnum,
  IsMongoId,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateJobDto {
  @ApiProperty({ example: 'Senior Backend Engineer' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'San Francisco, CA' })
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiProperty({
    example: 'Full-time',
    description: 'Full-time | Part-time | Contract | Remote | Internship',
  })
  @IsString()
  @IsNotEmpty()
  type: string;

  @ApiProperty({ example: '$120,000 - $160,000' })
  @IsString()
  @IsNotEmpty()
  salary: string;

  @ApiProperty({
    example: 'Engineering',
    description: 'Engineering | Design | Marketing | Sales | Product | Other',
  })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty({
    example: 'We are looking for a Senior Backend Engineer to join our growing team...',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    example: ['Node.js', 'TypeScript', 'MongoDB'],
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  tags: string[];

  @ApiPropertyOptional({ example: false, default: false })
  @IsOptional()
  @IsBoolean()
  featured?: boolean;

  @ApiPropertyOptional({
    example: 'active',
    enum: ['active', 'draft', 'closed'],
    default: 'active',
  })
  @IsOptional()
  @IsEnum(['active', 'draft', 'closed'])
  status?: string;

  @ApiProperty({
    example: '664abc123def456789012345',
    description: 'MongoDB ObjectId of the company this job belongs to',
  })
  @IsMongoId({ message: 'companyId must be a valid MongoDB ObjectId' })
  companyId: string;
}

export class UpdateJobDto {
  @ApiPropertyOptional({ example: 'Lead Backend Engineer' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ example: 'Remote' })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional({ example: 'Contract' })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiPropertyOptional({ example: '$140,000 - $180,000' })
  @IsOptional()
  @IsString()
  salary?: string;

  @ApiPropertyOptional({ example: 'Engineering' })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  featured?: boolean;

  @ApiPropertyOptional({ enum: ['active', 'draft', 'closed'] })
  @IsOptional()
  @IsEnum(['active', 'draft', 'closed'])
  status?: string;
}

// Query params for GET /jobs
export class JobQueryDto {
  @ApiPropertyOptional({
    example: 'backend engineer',
    description: 'Search jobs by title keyword',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    example: 'San Francisco, CA',
    description: 'Filter jobs by exact location string',
  })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional({
    example: 'Engineering',
    description: 'Filter by category',
  })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiPropertyOptional({
    example: 'active',
    enum: ['active', 'draft', 'closed'],
    description: 'Filter by status (default: active)',
  })
  @IsOptional()
  @IsEnum(['active', 'draft', 'closed'])
  status?: string;

  @ApiPropertyOptional({
    example: 'Full-time',
    description: 'Filter by job type',
  })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiPropertyOptional({
    example: '1',
    description: 'Page number (default: 1)',
  })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  page?: number;

  @ApiPropertyOptional({
    example: '10',
    description: 'Number of results per page (default: 10, max: 50)',
  })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  limit?: number;
}
