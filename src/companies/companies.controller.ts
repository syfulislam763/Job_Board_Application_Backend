import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { CompaniesService } from './companies.service';
import { CreateCompanyDto, UpdateCompanyDto } from './company.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Companies')
@Controller('companies')
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  // ── PUBLIC ───────────────────────────────────────────────────────────────

  @Get()
  @ApiOperation({ summary: 'Get all companies (public)' })
  @ApiResponse({ status: 200, description: 'List of all companies' })
  findAll() {
    return this.companiesService.findAll();
  }

  @Get('/me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get your company' })
  @ApiResponse({ status: 200, description: 'The company data' })
  @ApiResponse({ status: 404, description: 'Company not found' })
  findOnlyUserCompany(@CurrentUser() user: {_id: string}) {
    return this.companiesService.findOnlyUserCompany(user._id);
  }


  @Get(':id')
  @ApiOperation({ summary: 'Get a single company by ID (public)' })
  @ApiParam({ name: 'id', description: 'MongoDB ObjectId of the company' })
  @ApiResponse({ status: 200, description: 'The company data' })
  @ApiResponse({ status: 404, description: 'Company not found' })
  findOne(@Param('id') id: string) {
    return this.companiesService.findOne(id);
  }

  // ── PROTECTED (requires JWT token) ──────────────────────────────────────
  
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Create a company (requires login)',
    description: 'You must be logged in. The company will be linked to your account.',
  })
  @ApiResponse({ status: 201, description: 'Company created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized — missing or invalid token' })
  create(
    @Body() dto: CreateCompanyDto,
    @CurrentUser() user: { _id: string },
  ) {
    return this.companiesService.create(dto, user._id.toString());
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Update a company (requires login, must be owner)' })
  @ApiParam({ name: 'id', description: 'MongoDB ObjectId of the company' })
  @ApiResponse({ status: 200, description: 'Company updated' })
  @ApiResponse({ status: 403, description: 'Forbidden — you did not create this company' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateCompanyDto,
    @CurrentUser() user: { _id: string },
  ) {
    return this.companiesService.update(id, dto, user._id.toString());
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Delete a company (requires login, must be owner)' })
  @ApiParam({ name: 'id', description: 'MongoDB ObjectId of the company' })
  @ApiResponse({ status: 200, description: 'Company deleted' })
  @ApiResponse({ status: 403, description: 'Forbidden — you did not create this company' })
  remove(@Param('id') id: string, @CurrentUser() user: { _id: string }) {
    return this.companiesService.remove(id, user._id.toString());
  }
}
