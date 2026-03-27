import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsUrl,
  IsOptional,
  IsArray,
  MaxLength,
} from 'class-validator';

export class CreateCompanyDto {
  @ApiProperty({ example: 'Acme Corporation', description: 'Company name' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Technology', description: 'Industry sector' })
  @IsString()
  @IsNotEmpty()
  industry: string;

  @ApiProperty({ example: 'San Francisco, CA', description: 'Company headquarters' })
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiProperty({ example: '51-200', description: 'Employee count range' })
  @IsString()
  @IsNotEmpty()
  size: string;

  @ApiProperty({ example: '2015', description: 'Year the company was founded' })
  @IsString()
  @IsNotEmpty()
  founded: string;

  @ApiProperty({ example: 'https://acme.com', description: 'Company website URL' })
  @IsUrl({}, { message: 'website must be a valid URL (include https://)' })
  website: string;

  @ApiProperty({ example: 'AC', description: '1-2 letter initials for avatar' })
  @IsString()
  @MaxLength(2)
  initial: string;

  @ApiProperty({ example: '#6366f1', description: 'Brand color in hex format' })
  @IsString()
  @IsNotEmpty()
  color: string;

  @ApiProperty({ example: 'We build tools that help developers ship faster.' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 'To empower every developer on the planet.' })
  @IsString()
  @IsNotEmpty()
  mission: string;

  @ApiProperty({
    example: ['SaaS', 'Remote-first', 'Open Source'],
    description: 'Tags that describe the company',
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  tags: string[];

  @ApiProperty({
    example: ['Health Insurance', 'Unlimited PTO', 'Stock Options'],
    description: 'Employee perks',
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  perks: string[];
}

export class UpdateCompanyDto {
  @ApiPropertyOptional({ example: 'Acme Corp 2.0' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: 'Fintech' })
  @IsOptional()
  @IsString()
  industry?: string;

  @ApiPropertyOptional({ example: 'New York, NY' })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional({ example: '201-500' })
  @IsOptional()
  @IsString()
  size?: string;

  @ApiPropertyOptional({ example: '2018' })
  @IsOptional()
  @IsString()
  founded?: string;

  @ApiPropertyOptional({ example: 'https://newwebsite.com' })
  @IsOptional()
  @IsUrl()
  website?: string;

  @ApiPropertyOptional({ example: 'A2' })
  @IsOptional()
  @IsString()
  @MaxLength(2)
  initial?: string;

  @ApiPropertyOptional({ example: '#f59e0b' })
  @IsOptional()
  @IsString()
  color?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  mission?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  perks?: string[];
}
